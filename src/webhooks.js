/**
 * Webhooks: checks that a request to a `notification_url` was signed by Platmia.
 *
 * The header is `X-Platmia-Signature: t=<unix seconds>,v1=<hex HMAC-SHA256 of "<t>.<body>">`,
 * computed with the account's signing secret (`whsec_…`) over the body as it was sent.
 */

/**
 * Node
 */
const { createHmac, timingSafeEqual } = require('node:crypto');

/**
 * Internal
 */
const { PlatmiaError, SignatureVerificationError } = require('./errors');

/**
 * Config
 */
// A signed request older than this is refused: it may be an old one sent again by someone else
const DEFAULT_TOLERANCE_SECONDS = 300;

/**
 * Helpers
 */
const parseHeader = (header) => {
  const pairs = String(header || '').split(',').map((part) => part.trim().split('='));
  return {
    timestamp: (pairs.find(([name]) => name === 't') || [])[1],
    signatures: pairs.filter(([name]) => name === 'v1').map(([, value]) => value || ''),
  };
};

const isSameSignature = (given, expected) => {
  const [a, b] = [Buffer.from(given), Buffer.from(expected)];
  return a.length === b.length && timingSafeEqual(a, b);
};

/**
 * Answers the event of a webhook, once its signature and its age are checked.
 * `payload` is the body of the request as it arrived: its text or its bytes, never parsed JSON.
 */
const constructEvent = (payload, header, secret, { tolerance = DEFAULT_TOLERANCE_SECONDS } = {}) => {
  if (typeof payload !== 'string' && !(payload instanceof Uint8Array)) {
    throw new PlatmiaError('El cuerpo del webhook debe ser el texto o los bytes de la solicitud tal como llegó, sin interpretar: la firma se calcula sobre ellos.');
  }
  if (typeof secret !== 'string' || !secret) {
    throw new PlatmiaError('Falta el secreto de firma de tu cuenta (whsec_…).');
  }

  const { timestamp, signatures } = parseHeader(header);
  if (!timestamp || !signatures.length || !Number.isFinite(Number(timestamp))) {
    throw new SignatureVerificationError('El encabezado X-Platmia-Signature falta o no tiene la forma t=…,v1=….');
  }
  const expected = createHmac('sha256', secret).update(`${timestamp}.`).update(payload).digest('hex');
  if (!signatures.some((signature) => isSameSignature(signature, expected))) {
    throw new SignatureVerificationError('La firma del webhook no coincide: revisa el secreto de firma y que el cuerpo sea el original.');
  }
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > tolerance) {
    throw new SignatureVerificationError(`El webhook fue firmado hace más de ${tolerance} segundos.`);
  }

  return JSON.parse(Buffer.from(payload).toString('utf8'));
};

module.exports = { constructEvent };
