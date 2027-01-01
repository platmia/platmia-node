import type * as Generated from './generated';
import type {
  ErrorCode, Payment, PaymentCreate, PaymentWebhookEvent, RefundWebhookEvent,
} from './generated';

export * from './generated';

/**
 * El evento de un webhook: de un pago (`payment.<estado>`) o de un reembolso (`refund.<estado>`).
 * `data.object` dice cuál de los dos trae.
 */
export type WebhookEvent = PaymentWebhookEvent | RefundWebhookEvent;

/**
 * Opciones del cliente.
 */
export interface ClientOptions {
  /** Dirección de la API. Por defecto `https://api.platmia.com`. */
  baseUrl?: string;
  /** Cuánto espera cada solicitud, en milisegundos. Por defecto `30000`. */
  timeout?: number;
  /** Cuántas veces se reintenta una solicitud que falló por la red, por un error de Platmia o por exceso de solicitudes. Por defecto `2`. */
  maxRetries?: number;
  /** El `fetch` que envía las solicitudes. Por defecto, el de Node.js. */
  fetch?: typeof fetch;
}

/**
 * Opciones de una solicitud. Valen sólo para ella.
 */
export interface RequestOptions {
  /** Cuánto espera esta solicitud, en milisegundos. */
  timeout?: number;
  /** Cuántas veces se reintenta esta solicitud. */
  maxRetries?: number;
  /** Para abandonar la solicitud. */
  signal?: AbortSignal;
}

/**
 * Opciones de una solicitud que crea un pago o un reembolso.
 */
export interface IdempotentRequestOptions extends RequestOptions {
  /**
   * Tu clave de idempotencia, por ejemplo el número de tu pedido: letras sin acento, números y signos.
   * Repetir la solicitud con la misma clave responde lo ya creado: nunca se cobra ni se devuelve dos veces.
   */
  idempotencyKey?: string;
}

/**
 * Opciones de la espera del resultado de un pago.
 */
export interface WaitOptions {
  /** Cuánto se espera el resultado, en milisegundos. Por defecto `300000` (5 minutos). */
  waitTimeout?: number;
  /** Cada cuánto se consulta el pago, en milisegundos. Por defecto `2000`. */
  pollInterval?: number;
  /** Para abandonar la espera. */
  signal?: AbortSignal;
}

/**
 * Una página de una lista.
 */
export interface List<T> {
  /** Siempre `list`. */
  object: 'list';
  /** `true` cuando quedan más resultados después de esta página. */
  has_more: boolean;
  /** Valor para `ending_before` que trae la página anterior. `null` en la primera página. */
  previous_cursor: string | null;
  /** Valor para `starting_after` que trae la página siguiente. `null` en la última. */
  next_cursor: string | null;
  /** Los objetos de esta página, del más nuevo al más antiguo. */
  data: T[];
}

/**
 * Los pagos que envías a un terminal.
 */
export interface Payments extends Generated.Payments {
  /**
   * Crea un pago y espera su resultado: la integración completa en una llamada.
   *
   * Responde el pago cuando ya no está en el terminal. Revisa su `status`:
   *
   * - `payment_authorized`: el cliente pagó. Es el único estado que confirma el pago.
   * - `payment_rejected`: el pago no se concretó.
   * - `canceled`: cancelaste el pago desde la API.
   * - `started`: el terminal no pudo recibirlo (apagado, sin conexión u ocupado). Revisa el terminal y crea un pago nuevo.
   *
   * Si el resultado no llega en `waitTimeout`, lanza `WaitTimeoutError` con el pago, que sigue vivo en el terminal:
   * cancélalo con `cancel` o sigue esperando con `waitForResult`.
   *
   * El pago se responde con el `expand` y el `exclude` que indiques al crearlo.
   */
  createAndWait(body: PaymentCreate, options?: IdempotentRequestOptions & WaitOptions): Promise<Payment>;

  /**
   * Espera el resultado de un pago ya creado. Responde el pago cuando ya no está en el terminal.
   */
  waitForResult(id: string, options?: WaitOptions): Promise<Payment>;
}

/**
 * Los webhooks que Platmia envía a tu `notification_url`.
 */
export interface Webhooks {
  /**
   * Comprueba la firma de un webhook y responde su evento.
   *
   * @param payload El cuerpo de la solicitud tal como llegó: su texto o sus bytes, sin interpretar.
   * @param header El encabezado `X-Platmia-Signature` de la solicitud.
   * @param secret El secreto de firma de tu cuenta (`whsec_…`): Desarrolladores → Webhooks, en el panel de Platmia.
   * @param options `tolerance`: antigüedad máxima de la firma, en segundos. Por defecto `300`.
   * @throws {SignatureVerificationError} Cuando la firma falta, no coincide o es demasiado antigua.
   */
  constructEvent(payload: string | Uint8Array, header: string | null | undefined, secret: string, options?: { tolerance?: number }): WebhookEvent;
}

export declare const webhooks: Webhooks;

/**
 * El cliente de la API de Platmia. Crea uno con tu API Key y úsalo para todas tus solicitudes.
 *
 * ```js
 * const platmia = new Platmia(process.env.PLATMIA_API_KEY);
 * const payment = await platmia.payments.createAndWait({ terminal_id: 'ter_…', amount: 15990 });
 * ```
 */
export declare class Platmia {
  constructor(apiKey: string, options?: ClientOptions);

  payments: Payments;

  webhooks: Webhooks;
}

// The resources the API description names, each under its name: `platmia.terminals`, `platmia.refunds`, …
export interface Platmia extends Omit<Generated.Resources, 'payments'> {}

/**
 * Todo error del SDK.
 */
export declare class PlatmiaError extends Error {}

/**
 * La API respondió con un error. Cada `type` tiene su clase: `InvalidRequestError`, `AuthenticationError`, …
 */
export declare class ResponseError extends PlatmiaError {
  /** Código HTTP de la respuesta. */
  status: number;

  /** Clase del error, como `invalid_request_error`. */
  type: string | null;

  /** Motivo específico, cuando existe. Es estable: úsalo en tu código. */
  code: ErrorCode | (string & {}) | null;

  /** Para un campo inválido: el campo y el motivo, como `amount_is_invalid`. */
  messages: string[];

  /** Identificador de la solicitud: inclúyelo cuando escribas a soporte. */
  requestId: string | null;

  /** El cuerpo de la respuesta, tal como llegó. */
  body: unknown;
}

/**
 * No fue posible comunicarse con la API, o no respondió a tiempo. No se sabe si la solicitud llegó:
 * al crear un pago o un reembolso, repítela con la misma `idempotencyKey`.
 */
export declare class ConnectionError extends PlatmiaError {}

/**
 * Un webhook cuya firma falta, no coincide o es demasiado antigua.
 */
export declare class SignatureVerificationError extends PlatmiaError {}

/**
 * La espera del resultado de un pago terminó sin él. El pago sigue vivo.
 */
export declare class WaitTimeoutError extends PlatmiaError {
  /** El pago, como estaba la última vez que la API lo respondió. */
  payment: Payment;
}
