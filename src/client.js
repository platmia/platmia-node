/**
 * The client: one per API Key. It sends every request of the SDK, so what is common to all of
 * them lives here: authentication, the Idempotency-Key, timeouts, retries and errors.
 */

/**
 * Node
 */
const { randomUUID } = require('node:crypto');

/**
 * Internal
 */
const { ConnectionError, PlatmiaError, ResponseError } = require('./errors');
const { ERROR_CODES } = require('./generated/errors');
const { ERROR_CLASSES, ERROR_STATUSES } = require('./generated/errorTables');
const generatedResources = require('./generated');
const { TOO_MANY_REQUESTS, sleep } = require('./helpers');
const Payments = require('./payments');
const webhooks = require('./webhooks');
const version = require('./version');

/**
 * Config
 */
const DEFAULT_BASE_URL = 'https://api.platmia.com';
const DEFAULT_TIMEOUT_MS = 30000;
const DEFAULT_MAX_RETRIES = 2;
const RETRY_BASE_DELAY_MS = 500;
const RETRY_MAX_DELAY_MS = 8000;
const USER_AGENT = `platmia-node/${version} node/${process.versions.node}`;

// Safe to send again as they are. A POST is only when it carries an Idempotency-Key
const REPEATABLE_METHODS = ['GET', 'PUT'];

// A resource with something written by hand takes the place of the generated one
const RESOURCES = { ...generatedResources, payments: Payments };

// What a header carries the same from every language: visible ASCII
const HEADER_TEXT = /^[\x20-\x7E]+$/;

/**
 * Helpers
 */
// Half of the delay is random, so clients that failed together do not come back together
const getBackoff = (attempt) => {
  const delay = Math.min(RETRY_BASE_DELAY_MS * (2 ** attempt), RETRY_MAX_DELAY_MS);
  return delay / 2 + Math.random() * (delay / 2);
};

// How long the API asks to wait before the next attempt, when it says so
const getRetryAfter = (headers) => {
  const value = headers.get('retry-after');
  const seconds = Number(value);
  return value && seconds >= 0 ? seconds * 1000 : null;
};

// The key of a request and of its retries. A blank one counts as none: the API would read it as
// no key, and sending the request again would not be safe
const toIdempotencyKey = (given) => {
  const key = String(given ?? '').trim();
  if (!key) {
    return randomUUID();
  }
  if (!HEADER_TEXT.test(key)) {
    throw new PlatmiaError('La clave de idempotencia sólo puede llevar letras sin acento, números y signos: viaja en un encabezado HTTP.');
  }
  return key;
};

// A list goes as `name[]=a&name[]=b`, and what has no value does not go
const toQueryString = (query) => {
  const search = new URLSearchParams();
  Object.entries(query || {}).forEach(([name, value]) => {
    if (value === undefined || value === null) {
      return;
    }
    if (Array.isArray(value)) {
      value.forEach((item) => search.append(`${name}[]`, item));
      return;
    }
    search.append(name, value);
  });
  const text = search.toString();
  return text ? `?${text}` : '';
};

const parseJson = (text) => {
  try {
    return JSON.parse(text);
  } catch (error) {
    return undefined;
  }
};

const toResponseError = ({ status, headers, text }) => {
  const body = parseJson(text);
  const error = (body && body.error) || {};
  const messages = Array.isArray(error.messages) ? error.messages : [];
  const ErrorClass = ERROR_CLASSES[error.type] || ResponseError;
  const explanation = ERROR_CODES[error.code]
    || (messages.length && `La solicitud no es válida: ${messages.join(', ')}.`)
    || ERROR_STATUSES[status]
    || 'La API respondió con un error.';
  return new ErrorClass(`${explanation} (${[status, error.code || error.type].filter(Boolean).join(' ')})`, {
    status,
    type: error.type || null,
    code: error.code || null,
    messages,
    requestId: headers.get('x-request-id'),
    body: body === undefined ? text : body,
  });
};

/**
 * Client
 */
class Platmia {
  #apiKey;

  #baseUrl;

  #fetch;

  #maxRetries;

  #timeout;

  constructor(apiKey, options = {}) {
    if (typeof apiKey !== 'string' || !apiKey) {
      throw new PlatmiaError('Falta la API Key: new Platmia(process.env.PLATMIA_API_KEY).');
    }
    this.#apiKey = apiKey;
    this.#baseUrl = (options.baseUrl || DEFAULT_BASE_URL).replace(/\/+$/, '');
    if (!/^https?:\/\//i.test(this.#baseUrl)) {
      throw new PlatmiaError('La opción `baseUrl` debe ser una dirección completa, como https://api.platmia.com.');
    }
    this.#fetch = options.fetch || globalThis.fetch;
    this.#maxRetries = options.maxRetries ?? DEFAULT_MAX_RETRIES;
    this.#timeout = options.timeout ?? DEFAULT_TIMEOUT_MS;
    if (typeof this.#fetch !== 'function') {
      throw new PlatmiaError('Este SDK necesita fetch: usa Node.js 18 o superior, o pasa el tuyo en la opción `fetch`.');
    }

    Object.entries(RESOURCES).forEach(([name, ResourceClass]) => {
      this[name] = new ResourceClass(this);
    });
    this.webhooks = webhooks;
  }

  /**
   * Sends one request and answers what the API answered. An operation of a resource describes
   * it (`method`, `path`, `query`, `body`, `idempotent`, `timeout`); `options` are the caller's.
   */
  async request(operation, options = {}) {
    const {
      method, path, query, idempotent = false,
    } = operation;
    const hasBody = operation.body !== undefined && operation.body !== null;
    const headers = {
      Accept: 'application/json',
      Authorization: `Bearer ${this.#apiKey}`,
      'User-Agent': USER_AGENT,
      ...(hasBody ? { 'Content-Type': 'application/json' } : {}),
      // One key for the request and its retries: that is what makes a retry safe
      ...(idempotent ? { 'Idempotency-Key': toIdempotencyKey(options.idempotencyKey) } : {}),
    };
    const request = {
      url: `${this.#baseUrl}${path}${toQueryString(query)}`,
      init: {
        method,
        headers,
        body: hasBody ? JSON.stringify(operation.body) : undefined,
        // A redirect is not followed: it would turn a POST into a GET and answer another address as if it were the API
        redirect: 'manual',
      },
      timeout: options.timeout ?? operation.timeout ?? this.#timeout,
      signal: options.signal,
    };
    const maxRetries = options.maxRetries ?? this.#maxRetries;
    const isRepeatable = REPEATABLE_METHODS.includes(method) || idempotent;

    const attempt = async (number) => {
      const canRetry = number < maxRetries;
      const retryAfter = async (delay) => {
        await sleep(delay, request.signal);
        return attempt(number + 1);
      };
      let response;
      try {
        response = await this.#send(request);
      } catch (error) {
        // The caller gave up: that is not a failure of the connection, and what they gave up with is theirs
        if (request.signal && request.signal.aborted) {
          throw request.signal.reason;
        }
        if (isRepeatable && canRetry) {
          return retryAfter(getBackoff(number));
        }
        throw new ConnectionError(`No fue posible comunicarse con la API de Platmia: ${error.message}`, { cause: error });
      }

      if (response.status >= 200 && response.status < 300) {
        const body = parseJson(response.text);
        if (body === undefined) {
          throw new PlatmiaError(`La API respondió ${response.status} con un cuerpo que no es JSON.`);
        }
        return body;
      }
      // Too many requests: this one was not processed, so any request can be sent again
      const isRetryable = response.status === TOO_MANY_REQUESTS || (response.status >= 500 && isRepeatable);
      const asked = getRetryAfter(response.headers);
      // A pause longer than a call should hold its caller is theirs to take: the error is answered now
      if (isRetryable && canRetry && (asked === null || asked <= RETRY_MAX_DELAY_MS)) {
        return retryAfter(asked ?? getBackoff(number));
      }
      throw toResponseError(response);
    };

    return attempt(0);
  }

  async #send({
    url, init, timeout, signal,
  }) {
    const controller = new AbortController();
    let isTimedOut = false;
    const timer = setTimeout(() => {
      isTimedOut = true;
      controller.abort();
    }, timeout);
    const abort = () => controller.abort(signal.reason);
    if (signal) {
      if (signal.aborted) {
        abort();
      }
      signal.addEventListener('abort', abort, { once: true });
    }
    try {
      const response = await this.#fetch(url, { ...init, signal: controller.signal });
      return { status: response.status, headers: response.headers, text: await response.text() };
    } catch (error) {
      if (isTimedOut) {
        throw new Error(`no respondió en ${timeout} ms`, { cause: error });
      }
      // What fetch says ("fetch failed") explains nothing: the reason is in its cause
      throw (error.cause instanceof Error && error.cause.message ? new Error(error.cause.message, { cause: error }) : error);
    } finally {
      clearTimeout(timer);
      if (signal) {
        signal.removeEventListener('abort', abort);
      }
    }
  }
}

module.exports = Platmia;
