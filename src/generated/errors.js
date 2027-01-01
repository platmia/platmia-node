// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const { ResponseError } = require('../errors');

class AuthenticationError extends ResponseError {}
class InvalidRequestError extends ResponseError {}
class RequestError extends ResponseError {}
class IdempotencyError extends ResponseError {}
class RateLimitError extends ResponseError {}
class ApiError extends ResponseError {}

// What each `code` means
const ERROR_CODES = {
  unauthorized: 'Falta la API Key o no es válida.',
  not_found: 'El objeto no existe o no pertenece a tu cuenta.',
  amount_above_remaining: 'El monto supera lo que queda por reembolsar del pago.',
  fee_rate_already_exists: 'Ya tienes una tarifa para los mismos cobros que empieza ese día. Cámbiala, o crea la nueva con otro `starts_on`.',
  invalid_amount: 'El monto no es válido: el terminal no lo acepta o, en un reembolso, no es un número entero mayor que cero.',
  invalid_app: 'La integración con el proveedor del terminal no está configurada o está deshabilitada en tu cuenta. Revísala en Integraciones, en el panel de Platmia.',
  invalid_app_credentials: 'El proveedor del terminal rechazó las credenciales de la integración. Revísalas y compruébalas en Integraciones, en el panel de Platmia.',
  invalid_date_range: 'El día o el rango de días no es válido: envía cada día como `AAAA-MM-DD`, y `from` junto con `to`, anterior o igual a él. Un rango abarca hasta 366 días.',
  invalid_group_by: 'El valor de `group_by` no es uno de los que acepta el resumen.',
  invalid_idempotency_key: 'La `Idempotency-Key` supera los 100 caracteres.',
  invalid_state: 'El pago no está en un estado que permita esta acción. Por ejemplo: cancelar un pago que ya terminó, o reembolsar uno que no fue aprobado o que ya se devolvió por completo.',
  invalid_terminal_type: 'El proveedor del terminal no permite esta acción. Por ejemplo: cancelar un pago en Getnet o Bci Pagos, o vincular un terminal que no es de Bci Pagos.',
  partial_refund_not_available_yet: 'En Bci Pagos, el día del pago sólo se reembolsa el pago completo. Un reembolso parcial se puede hacer desde el día siguiente.',
  payment_in_progress: 'Otra solicitud con la misma `Idempotency-Key` sigue enviando el pago al terminal. Repítela en unos segundos, con la misma clave: recibes ese pago.',
  refund_in_progress: 'Ya hay un reembolso de este pago en curso. Espera a que termine y consulta los reembolsos del pago antes de pedir otro.',
  refunds_not_supported: 'Este pago no se puede reembolsar desde la API. En Getnet, los reembolsos se gestionan directamente con el proveedor.',
  terminal_pairing_required: 'El número de serie de un terminal Bci Pagos sólo se asigna al vincularlo con el código que muestra el equipo.',
  unable_to_cancel_external_payment_order: 'El proveedor no pudo cancelar el pago. Consúltalo: puede que el cliente ya haya pagado.',
  unable_to_pair_terminal: 'Bci Pagos rechazó el código de vinculación. Genera uno nuevo en el terminal e intenta otra vez.',
  unable_to_refund_external_payment_order: 'El reembolso no se completó. El intento queda entre los reembolsos del pago con su estado y, si falló, su motivo. Consúltalo antes de reintentar.',
};

module.exports = {
  ERROR_CODES,
  AuthenticationError,
  InvalidRequestError,
  RequestError,
  IdempotencyError,
  RateLimitError,
  ApiError,
};
