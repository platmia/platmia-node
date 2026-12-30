// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const errors = require('./errors');

// The class of an error, by the `type` the API answers
const ERROR_CLASSES = {
  authentication_error: errors.AuthenticationError,
  invalid_request_error: errors.InvalidRequestError,
  request_error: errors.RequestError,
  idempotency_error: errors.IdempotencyError,
  rate_limit_error: errors.RateLimitError,
  api_error: errors.ApiError,
};

// What each documented HTTP status means
const ERROR_STATUSES = {
  400: 'La solicitud no es válida. `code` dice por qué; cuando el problema es un campo, `messages` dice cuál.',
  401: 'Falta la API Key o no es válida.',
  404: 'El objeto no existe o no pertenece a tu cuenta.',
  409: 'La `Idempotency-Key` ya se usó para otra solicitud: un pago con otro monto u otro terminal, o un reembolso de otro pago o por otro monto.',
  429: 'Demasiadas solicitudes. Espera un momento y reintenta.',
  500: 'Algo falló de nuestro lado. Puedes reintentar; al crear un pago o un reembolso, hazlo con la misma `Idempotency-Key`.',
};

module.exports = { ERROR_CLASSES, ERROR_STATUSES };
