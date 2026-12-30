/**
 * Payments, with what the API description cannot say: waiting for the result of one.
 *
 * A payment is answered as soon as its terminal has it (`sent_to_terminal`), and its result
 * comes later, when the customer pays. `createAndWait` is the whole flow in one call.
 */

/**
 * Internal
 */
const { ConnectionError, ResponseError, WaitTimeoutError } = require('./errors');
const GeneratedPayments = require('./generated/payments');
const { TOO_MANY_REQUESTS, sleep } = require('./helpers');

/**
 * Config
 */
const WAITING_STATUS = 'sent_to_terminal';
const DEFAULT_WAIT_TIMEOUT_MS = 5 * 60 * 1000;
const DEFAULT_POLL_INTERVAL_MS = 2000;
// A lookup that hangs must not hold the wait: the next one is seconds away
const MAX_LOOKUP_TIMEOUT_MS = 10000;
// The last lookup of a wait still gets the time an answer takes
const MIN_LOOKUP_TIMEOUT_MS = 1000;
// What a creation says of how the payment is answered, and a lookup must say too
const ANSWER_PARAMS = ['expand', 'exclude'];

/**
 * Helpers
 */
// A lookup that failed for now says nothing about the payment: the next one may answer
const isTemporary = (error) => error instanceof ConnectionError
  || (error instanceof ResponseError && (error.status >= 500 || error.status === TOO_MANY_REQUESTS));

const pick = (object, names) => Object.fromEntries(names.filter((name) => object[name] !== undefined).map((name) => [name, object[name]]));

class Payments extends GeneratedPayments {
  /**
   * Creates a payment and waits for its result. Answers the payment once it is no longer on
   * the terminal: approved, rejected or canceled, or `started` when the terminal never took it.
   */
  async createAndWait(body, options = {}) {
    const payment = await this.create(body, options);
    return this.#wait(payment, options, pick(body || {}, ANSWER_PARAMS));
  }

  // Waits for the result of a payment already created
  async waitForResult(id, options = {}) {
    return this.#wait({ id }, options);
  }

  // `known` is the payment as its creation answered it, or only its id
  async #wait(known, { waitTimeout = DEFAULT_WAIT_TIMEOUT_MS, pollInterval = DEFAULT_POLL_INTERVAL_MS, signal }, params) {
    const deadline = Date.now() + waitTimeout;
    // The payment as last seen: nothing yet when only its id is known
    let seen = known.status ? known : null;
    if (seen && seen.status !== WAITING_STATUS) {
      return seen;
    }

    let failure = null;
    // A payment just created was seen a moment ago: its first lookup waits its turn
    let pause = seen ? pollInterval : 0;
    /* eslint-disable no-await-in-loop -- a lookup comes after the pause before it */
    for (;;) {
      await sleep(Math.min(pause, Math.max(deadline - Date.now(), 0)), signal);
      pause = pollInterval;
      const timeout = Math.min(Math.max(deadline - Date.now(), MIN_LOOKUP_TIMEOUT_MS), MAX_LOOKUP_TIMEOUT_MS);
      try {
        // Sent once: the wait is what tries again
        seen = await this.get(known.id, params, { signal, timeout, maxRetries: 0 });
        failure = null;
      } catch (error) {
        if (!isTemporary(error)) {
          throw error;
        }
        failure = error;
      }
      if (!failure && seen.status !== WAITING_STATUS) {
        return seen;
      }
      if (Date.now() >= deadline) {
        // Never seen: a payment known only by its id, whose every lookup failed
        if (!seen) {
          throw failure;
        }
        throw new WaitTimeoutError(
          `El resultado del pago ${seen.id} no llegó en ${waitTimeout} ms. El pago sigue vivo: cancélalo o sigue esperando con waitForResult.`,
          seen,
          failure ? { cause: failure } : undefined,
        );
      }
    }
    /* eslint-enable no-await-in-loop */
  }
}

module.exports = Payments;
