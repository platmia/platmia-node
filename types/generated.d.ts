// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
import type { IdempotentRequestOptions, List, ResponseError, RequestOptions } from './index';

/**
 * Un terminal de pago (POS) de tu cuenta: el equipo donde tu cliente paga. Lo registras una vez y desde entonces le envías pagos.
 */
export interface Terminal {
  /**
   * Identificador del terminal. Comienza con `ter_`.
   */
  id: string;
  /**
   * Tipo de objeto. Siempre `terminal`.
   */
  object: 'terminal';
  /**
   * Cuenta a la que pertenece el terminal.
   */
  account_id: string;
  /**
   * Tienda Shopify a la que está asociado el terminal, cuando cobra órdenes de Shopify POS.
   */
  app_shopify_id: string | null;
  /**
   * Nombre con el que reconoces el terminal, por ejemplo `Caja 1`.
   */
  description: string | null;
  /**
   * Identificador del equipo en el proveedor. Mercado Pago: el ID del dispositivo. Getnet: el ID del terminal. Bci Pagos: el número de serie, que sólo se asigna al vincular el terminal.
   */
  external_id: string | null;
  /**
   * Sucursal de la tienda a la que está asociado el terminal.
   */
  location_id: string | null;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado.
   */
  metadata: Record<string, unknown> | null;
  /**
   * Sistema de ventas cuyas órdenes cobra el terminal.
   */
  sales_source: 'shopify' | 'vtex' | 'bsale' | null;
  /**
   * Configuración que pide cada proveedor.
   */
  service_config: TerminalServiceConfig | null;
  /**
   * Proveedor del terminal. `simulated` es un terminal de pruebas que no necesita un equipo.
   */
  type: 'bcipagos' | 'getnet' | 'mercadopago' | 'simulated';
  /**
   * Nombre del proveedor, para mostrar.
   */
  type_name: string;
  /**
   * Fecha de creación.
   */
  created_at: string;
  /**
   * Fecha de la última modificación.
   */
  updated_at: string;
}

export interface TerminalCreate {
  /**
   * Proveedor del terminal. `simulated` es un terminal de pruebas que no necesita un equipo.
   */
  type: 'bcipagos' | 'getnet' | 'mercadopago' | 'simulated';
  /**
   * Nombre con el que reconoces el terminal, por ejemplo `Caja 1`.
   */
  description?: string | null;
  /**
   * Identificador del equipo en el proveedor. Requerido en Mercado Pago y Getnet. No lo envíes para Bci Pagos: se asigna al vincular el terminal.
   */
  external_id?: string | null;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado. En Mercado Pago, `operating_mode` (`PDV` o `STANDALONE`) configura el modo de operación del equipo: usa `PDV` para cobrar desde la API.
   */
  metadata?: Record<string, unknown> | null;
  /**
   * Configuración que pide cada proveedor.
   */
  service_config?: TerminalServiceConfig | null;
  /**
   * Sistema de ventas cuyas órdenes cobra el terminal.
   */
  sales_source?: 'shopify' | 'vtex' | 'bsale' | null;
  /**
   * Tienda Shopify a la que está asociado el terminal, cuando cobra órdenes de Shopify POS.
   */
  app_shopify_id?: string | null;
  /**
   * Sucursal de la tienda a la que está asociado el terminal.
   */
  location_id?: string | null;
}

/**
 * Sólo cambian los campos que envías. El proveedor (`type`) de un terminal no se puede cambiar.
 */
export interface TerminalUpdate {
  /**
   * Nombre con el que reconoces el terminal, por ejemplo `Caja 1`.
   */
  description?: string | null;
  /**
   * Identificador del equipo en el proveedor. Requerido en Mercado Pago y Getnet. No lo envíes para Bci Pagos: se asigna al vincular el terminal.
   */
  external_id?: string | null;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado. En Mercado Pago, `operating_mode` (`PDV` o `STANDALONE`) configura el modo de operación del equipo: usa `PDV` para cobrar desde la API.
   */
  metadata?: Record<string, unknown> | null;
  /**
   * Configuración que pide cada proveedor.
   */
  service_config?: TerminalServiceConfig | null;
  /**
   * Sistema de ventas cuyas órdenes cobra el terminal.
   */
  sales_source?: 'shopify' | 'vtex' | 'bsale' | null;
  /**
   * Tienda Shopify a la que está asociado el terminal, cuando cobra órdenes de Shopify POS.
   */
  app_shopify_id?: string | null;
  /**
   * Sucursal de la tienda a la que está asociado el terminal.
   */
  location_id?: string | null;
}

export interface TerminalPairing {
  /**
   * Código de 5 dígitos que muestra el terminal. Dura cerca de 5 minutos.
   */
  code: string;
}

/**
 * Un pago que tu cliente hace en un terminal. Nace en `started`, pasa a `sent_to_terminal` cuando el terminal lo recibe y termina según su resultado.
 */
export interface Payment {
  /**
   * Identificador del pago.
   */
  id: string;
  /**
   * Tipo de objeto. Siempre `payment`.
   */
  object: 'payment';
  /**
   * Cuenta a la que pertenece el pago.
   */
  account_id: string;
  /**
   * Monto a cobrar, en pesos chilenos y sin decimales.
   */
  amount: number;
  /**
   * Monto reembolsado hasta ahora.
   */
  amount_refunded: number;
  /**
   * Veces que el pago se envió al terminal.
   */
  attempts: number;
  /**
   * Fecha en que el pago fue aprobado.
   */
  authorized_at: string | null;
  /**
   * Fecha en que cancelaste el pago.
   */
  canceled_at: string | null;
  /**
   * Canal por el que paga tu cliente.
   *
   * - `in_person`: Tu cliente paga en persona, en un terminal.
   */
  channel: 'in_person';
  /**
   * Moneda. Siempre `clp`.
   */
  currency: 'clp';
  /**
   * Descripción del pago, para tu referencia.
   */
  description: string | null;
  /**
   * Identificador del pago en el proveedor del terminal.
   */
  external_id: string | null;
  /**
   * Por qué no se concretó un pago en `payment_rejected`. `null` en los demás.
   *
   * - `refused`: El proveedor o el terminal rechazó el pago: la tarjeta fue rechazada o el pago se canceló en el terminal. `failure_message` trae su motivo.
   * - `unreachable`: El pago no llegó al terminal.
   * - `no_response`: El terminal no respondió: nadie presentó la tarjeta o el equipo perdió la conexión.
   */
  failure_code: 'refused' | 'unreachable' | 'no_response' | null;
  /**
   * Motivo del rechazo, en palabras del proveedor.
   */
  failure_message: string | null;
  /**
   * Valor del encabezado `Idempotency-Key` con el que se creó el pago.
   */
  idempotency_key: string | null;
  /**
   * `true` cuando el pago mueve dinero real. `false` en un terminal simulado o en modo de prueba.
   */
  livemode: boolean;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado.
   */
  metadata: Record<string, unknown> | null;
  /**
   * URL de tu sistema donde recibes un webhook con cada cambio de estado.
   */
  notification_url: string | null;
  /**
   * Datos de la tarjeta con la que se pagó, con la misma forma para todos los proveedores. `null` mientras el cliente no ha pagado.
   */
  payment_method: PaymentMethod | null;
  /**
   * Proveedor que procesa el pago. Es el `type` de su terminal.
   */
  provider: string | null;
  /**
   * Número de operación que el proveedor le dio al pago aprobado. Con él encuentras el pago en el proveedor. `null` mientras el pago no está aprobado y cuando el proveedor no lo informa.
   */
  provider_payment_id: string | null;
  /**
   * `true` cuando el pago tiene un reembolso, total o parcial.
   */
  refunded: boolean;
  /**
   * Fecha del último reembolso.
   */
  refunded_at: string | null;
  /**
   * Fecha en que el pago fue rechazado. `null` en un pago que no está en `payment_rejected`.
   */
  rejected_at: string | null;
  /**
   * Fecha en que el terminal recibió el pago.
   */
  sent_at: string | null;
  /**
   * Estado del pago.
   *
   * - `started`: El pago fue creado. Si la respuesta de la creación trae este estado, el terminal no pudo recibirlo.
   * - `sent_to_terminal`: El pago está en el terminal, esperando al cliente.
   * - `payment_authorized`: El pago fue aprobado. Es el único estado que confirma que el cliente pagó.
   * - `payment_rejected`: El pago no se concretó: la tarjeta fue rechazada, se canceló en el terminal o el terminal no respondió.
   * - `payment_refunded`: El pago fue reembolsado por completo.
   * - `canceled`: Cancelaste el pago desde la API antes de que el cliente pagara.
   */
  status: 'started' | 'sent_to_terminal' | 'payment_authorized' | 'payment_rejected' | 'payment_refunded' | 'canceled';
  /**
   * Identificador de la orden en tu tienda. Para un terminal asociado a Shopify, es la orden que se marca como pagada cuando el pago se aprueba.
   */
  store_external_id: string | null;
  /**
   * Estado de un pago que es una parte de un pago dividido de Shopify POS. `null` en los demás pagos.
   */
  store_payment_status: 'pending' | 'settling' | 'settled' | 'voided' | null;
  /**
   * Terminal al que se envió el pago.
   */
  terminal_id: string | null;
  /**
   * Propina que tu cliente agregó en el terminal, además de `amount`. `0` cuando no dejó propina.
   */
  tip_amount: number;
  /**
   * Fecha de creación.
   */
  created_at: string;
  /**
   * Fecha de la última modificación.
   */
  updated_at: string;
  /**
   * El terminal del pago. Sólo con `expand[]=terminal`.
   */
  terminal?: Terminal;
}

/**
 * Datos de la tarjeta con la que se pagó, con la misma forma para todos los proveedores. `null` mientras el cliente no ha pagado.
 */
export interface PaymentMethod {
  /**
   * Marca de la tarjeta: `visa`, `mastercard`, `amex`, `diners`, `presto`, `mercadopago` o `unknown`. `null` cuando el proveedor no la informa.
   */
  brand: string | null;
  /**
   * Nombre de la marca, para mostrar.
   */
  brand_name: string | null;
  /**
   * Tipo de tarjeta: `credit`, `debit`, `prepaid`, `mercadopago` (saldo en cuenta) o `unknown`.
   */
  funding: string | null;
  /**
   * Últimos 4 dígitos de la tarjeta.
   */
  last4: string | null;
  /**
   * Primeros dígitos de la tarjeta.
   */
  bin: string | null;
  /**
   * Número de cuotas. `1` cuando el pago es sin cuotas.
   */
  installments: number;
  /**
   * Código de autorización del pago. `null` cuando el proveedor no lo informa.
   */
  auth_code: string | null;
}

export interface PaymentCreate {
  /**
   * Terminal donde se cobrará.
   */
  terminal_id: string;
  /**
   * Monto a cobrar, en pesos chilenos y sin decimales. En Getnet, el mínimo es $500.
   */
  amount: number;
  /**
   * Descripción del pago, para tu referencia.
   */
  description?: string | null;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado.
   */
  metadata?: Record<string, unknown> | null;
  /**
   * URL de tu sistema donde recibes un webhook con cada cambio de estado.
   */
  notification_url?: string | null;
  /**
   * Identificador de la orden en tu tienda. Para un terminal asociado a Shopify, es la orden que se marca como pagada cuando el pago se aprueba.
   */
  store_external_id?: string | null;
  /**
   * Objetos relacionados que quieres recibir completos en la respuesta.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir en la respuesta.
   */
  exclude?: string[];
}

/**
 * Sólo cambian los campos que envías. El monto y el terminal de un pago no se pueden cambiar.
 */
export interface PaymentUpdate {
  /**
   * Descripción del pago, para tu referencia.
   */
  description?: string | null;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado.
   */
  metadata?: Record<string, unknown> | null;
  /**
   * URL de tu sistema donde recibes un webhook con cada cambio de estado.
   */
  notification_url?: string | null;
  /**
   * Identificador de la orden en tu tienda. Para un terminal asociado a Shopify, es la orden que se marca como pagada cuando el pago se aprueba.
   */
  store_external_id?: string | null;
}

export interface PaymentAction {
  /**
   * Objetos relacionados que quieres recibir completos en la respuesta.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir en la respuesta.
   */
  exclude?: string[];
}

/**
 * Un reembolso de un pago: dinero que vuelve a tu cliente, todo el pago o una parte. Un pago puede tener varios, y la suma de los que terminan en `succeeded` es su `amount_refunded`.
 */
export interface Refund {
  /**
   * Identificador del reembolso. Comienza con `ref_`.
   */
  id: string;
  /**
   * Tipo de objeto. Siempre `refund`.
   */
  object: 'refund';
  /**
   * Cuenta a la que pertenece el reembolso.
   */
  account_id: string;
  /**
   * Monto del reembolso, en pesos chilenos y sin decimales.
   */
  amount: number;
  /**
   * Moneda. Siempre `clp`.
   */
  currency: 'clp';
  /**
   * Por qué falló un reembolso en `failed`. `null` en los demás.
   *
   * - `refused`: El proveedor o el terminal rechazó el reembolso. `failure_message` trae su motivo.
   * - `unreachable`: No fue posible comunicarse con el proveedor o con el terminal.
   * - `no_response`: El terminal no respondió: nadie presentó la tarjeta o el equipo perdió la conexión.
   */
  failure_code: 'refused' | 'unreachable' | 'no_response' | null;
  /**
   * Motivo del rechazo, en palabras del proveedor.
   */
  failure_message: string | null;
  /**
   * Valor del encabezado `Idempotency-Key` con el que se creó el reembolso.
   */
  idempotency_key: string | null;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado.
   */
  metadata: Record<string, unknown> | null;
  /**
   * Cómo vuelve el dinero en un terminal Bci Pagos. `null` en los demás proveedores.
   *
   * - `void`: Anulación: el día del pago, por el pago completo y sin la tarjeta.
   * - `return`: Devolución: desde el día siguiente, con la tarjeta del cliente en el terminal.
   */
  method: 'void' | 'return' | null;
  /**
   * Pago que se reembolsa.
   */
  payment_id: string;
  /**
   * Identificador del reembolso en el proveedor del terminal, cuando lo informa.
   */
  provider_refund_id: string | null;
  /**
   * Motivo del reembolso, para tu referencia.
   */
  reason: string | null;
  /**
   * Desde dónde se pidió el reembolso.
   *
   * - `api`: Tu integración, con una API Key.
   * - `admin`: Una persona, en el panel de Platmia.
   * - `store`: Un reembolso hecho en tu tienda, por ejemplo en Shopify POS.
   * - `provider`: Directamente en el proveedor del terminal, por ejemplo en tu cuenta de Mercado Pago.
   */
  source: 'api' | 'admin' | 'store' | 'provider' | null;
  /**
   * Estado del reembolso.
   *
   * - `pending`: Todavía no se conoce su resultado, por ejemplo porque el terminal no ha respondido. Consulta el reembolso para conocerlo.
   * - `succeeded`: El dinero volvió a tu cliente. Es el único estado que suma en el `amount_refunded` del pago.
   * - `failed`: El reembolso no se hizo. `failure_code` dice por qué.
   */
  status: 'pending' | 'succeeded' | 'failed';
  /**
   * Identificador del reembolso en tu tienda, cuando se pidió desde ella.
   */
  store_refund_id: string | null;
  /**
   * Fecha de creación.
   */
  created_at: string;
  /**
   * Fecha de la última modificación.
   */
  updated_at: string;
  /**
   * El pago del reembolso. Sólo con `expand[]=payment`.
   */
  payment?: Payment;
}

export interface RefundCreate {
  /**
   * Pago a reembolsar. Debe estar aprobado (`payment_authorized`).
   */
  payment_id: string;
  /**
   * Monto a reembolsar: un número entero mayor que cero, hasta lo que queda del pago. Si no lo envías, se reembolsa todo lo que queda.
   */
  amount?: number;
  /**
   * Motivo del reembolso, para tu referencia.
   */
  reason?: string | null;
  /**
   * Datos propios que quieras guardar junto al objeto, como pares clave-valor (máximo 50 claves). Lo que envías se combina con lo ya guardado.
   */
  metadata?: Record<string, unknown> | null;
  /**
   * Objetos relacionados que quieres recibir completos en la respuesta.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir en la respuesta.
   */
  exclude?: string[];
}

/**
 * Lo que recibe tu `notification_url` cada vez que un pago cambia de estado.
 */
export interface WebhookEvent {
  /**
   * Identificador del pago.
   */
  id: string;
  /**
   * `payment.` seguido del estado del pago, por ejemplo `payment.payment_authorized`.
   */
  event: string;
  /**
   * El pago en ese momento, con su terminal incluido.
   */
  data: Payment;
}

export interface TerminalListParams {
  /**
   * Cuántos objetos trae la página.
   */
  limit?: number;
  /**
   * Trae la página que sigue a este ID: usa el `next_cursor` de la respuesta anterior.
   */
  starting_after?: string;
  /**
   * Trae la página anterior a este ID: usa el `previous_cursor` de la respuesta anterior.
   */
  ending_before?: string;
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface TerminalGetParams {
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface PaymentListParams {
  /**
   * Cuántos objetos trae la página.
   */
  limit?: number;
  /**
   * Trae la página que sigue a este ID: usa el `next_cursor` de la respuesta anterior.
   */
  starting_after?: string;
  /**
   * Trae la página anterior a este ID: usa el `previous_cursor` de la respuesta anterior.
   */
  ending_before?: string;
  /**
   * Sólo los pagos cuya descripción contiene este texto.
   */
  description?: string;
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface PaymentGetParams {
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface RefundListParams {
  /**
   * Cuántos objetos trae la página.
   */
  limit?: number;
  /**
   * Trae la página que sigue a este ID: usa el `next_cursor` de la respuesta anterior.
   */
  starting_after?: string;
  /**
   * Trae la página anterior a este ID: usa el `previous_cursor` de la respuesta anterior.
   */
  ending_before?: string;
  /**
   * Sólo los reembolsos de este pago.
   */
  payment_id?: string;
  /**
   * Sólo los reembolsos en este estado.
   */
  status?: 'pending' | 'succeeded' | 'failed';
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface RefundGetParams {
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

/**
 * Configuración que pide cada proveedor.
 */
export interface TerminalServiceConfig {
  /**
   * `true` cuando el equipo pertenece al ambiente de pruebas del proveedor (Getnet y Bci Pagos).
   */
  test_mode?: boolean;
  /**
   * ID de sucursal. Requerido en Getnet.
   */
  branch_id?: string;
  /**
   * Número de serie del equipo. Requerido en Getnet.
   */
  serial_number?: string;
}

/**
 * Los equipos donde tus clientes pagan.
 */
export interface Terminals {
  /**
   * Listar terminales
   *
   * Los terminales de tu cuenta, del más nuevo al más antiguo.
   */
  list(params?: TerminalListParams, options?: RequestOptions): Promise<List<Terminal>>;

  /**
   * Listar terminales, uno por uno y del más nuevo al más antiguo: pide la página siguiente cuando la anterior se termina.
   */
  iterate(params?: Omit<TerminalListParams, 'ending_before'>, options?: RequestOptions): AsyncIterableIterator<Terminal>;

  /**
   * Crear un terminal
   *
   * Registra un terminal en tu cuenta. Cada proveedor pide datos distintos: sigue la [guía de tu proveedor](https://platmia.com/docs/proveedores). Antes, habilita la integración con ese proveedor en Integraciones, en el panel de Platmia.
   *
   * Códigos de error: `invalid_terminal_type`, `invalid_app`, `terminal_pairing_required`.
   */
  create(body: TerminalCreate, options?: RequestOptions): Promise<Terminal>;

  /**
   * Obtener un terminal
   *
   * Devuelve un terminal de tu cuenta.
   */
  get(id: string, params?: TerminalGetParams, options?: RequestOptions): Promise<Terminal>;

  /**
   * Actualizar un terminal
   *
   * Cambia los datos de un terminal. Sólo cambian los campos que envías; el proveedor (`type`) no se puede cambiar.
   *
   * Códigos de error: `invalid_terminal_type`, `invalid_app`, `terminal_pairing_required`.
   */
  update(id: string, body: TerminalUpdate, options?: RequestOptions): Promise<Terminal>;

  /**
   * Eliminar un terminal
   *
   * El terminal deja de aparecer en tu cuenta y ya no puedes enviarle pagos. Los pagos que recibió se conservan.
   */
  delete(id: string, options?: RequestOptions): Promise<Terminal>;

  /**
   * Vincular un terminal Bci Pagos
   *
   * Asocia el equipo físico a este terminal con el código que muestra su pantalla. En el equipo, abre la aplicación Agente TCloud: Config > Connection Mode > Cloud > Bind New EPOS. Al vincular, el número de serie del equipo queda en `external_id` y el terminal puede recibir cobros. Sólo para terminales Bci Pagos.
   *
   * Códigos de error: `invalid_terminal_type`, `invalid_app`, `invalid_app_credentials`, `unable_to_pair_terminal`.
   */
  pair(id: string, body: TerminalPairing, options?: RequestOptions): Promise<Terminal>;
}

/**
 * Los pagos que envías a un terminal.
 */
export interface Payments {
  /**
   * Listar pagos
   *
   * Los pagos de tu cuenta, del más nuevo al más antiguo.
   */
  list(params?: PaymentListParams, options?: RequestOptions): Promise<List<Payment>>;

  /**
   * Listar pagos, uno por uno y del más nuevo al más antiguo: pide la página siguiente cuando la anterior se termina.
   */
  iterate(params?: Omit<PaymentListParams, 'ending_before'>, options?: RequestOptions): AsyncIterableIterator<Payment>;

  /**
   * Crear un pago
   *
   * Crea un pago y lo envía al terminal, que le cobra a tu cliente. La respuesta llega de inmediato, sin esperar a que el cliente pague: el resultado lo recibes por [webhook](https://platmia.com/docs/webhooks) en tu `notification_url`, o consultando el pago.
   *
   * Revisa el `status` de la respuesta. Con `sent_to_terminal`, el pago está en el terminal. Con `started`, el terminal no pudo recibirlo (por ejemplo, está apagado, sin conexión u ocupado): revisa el terminal y crea un pago nuevo, con otra `Idempotency-Key`.
   *
   * Envía siempre una [`Idempotency-Key`](https://platmia.com/docs/idempotencia): si la solicitud falla por la red, puedes repetirla sin riesgo de cobrar dos veces.
   *
   * Pasa tu clave en `options.idempotencyKey`. Sin ella, el SDK genera una, que sólo protege sus propios reintentos.
   *
   * Códigos de error: `invalid_idempotency_key`, `payment_in_progress`, `not_found`.
   */
  create(body: PaymentCreate, options?: IdempotentRequestOptions): Promise<Payment>;

  /**
   * Obtener un pago
   *
   * Devuelve un pago con su estado actual. Es la forma de conocer el resultado cuando no usas webhooks.
   */
  get(id: string, params?: PaymentGetParams, options?: RequestOptions): Promise<Payment>;

  /**
   * Actualizar un pago
   *
   * Cambia los datos de un pago. Sólo cambian los campos que envías; el monto y el terminal no se pueden cambiar.
   */
  update(id: string, body: PaymentUpdate, options?: RequestOptions): Promise<Payment>;

  /**
   * Cancelar un pago
   *
   * Retira del terminal un pago que el cliente todavía no hace, y lo deja en `canceled`. Disponible en Mercado Pago y en el terminal simulado. En Getnet y Bci Pagos el pago se cancela en el propio terminal, y termina en `payment_rejected`.
   *
   * Códigos de error: `invalid_state`, `invalid_terminal_type`, `invalid_app`, `unable_to_cancel_external_payment_order`.
   */
  cancel(id: string, body?: PaymentAction, options?: RequestOptions): Promise<Payment>;
}

/**
 * El dinero que devuelves a tus clientes, de un pago completo o de una parte.
 */
export interface Refunds {
  /**
   * Listar reembolsos
   *
   * Los reembolsos de tu cuenta, del más nuevo al más antiguo. Con `payment_id`, los de un pago.
   */
  list(params?: RefundListParams, options?: RequestOptions): Promise<List<Refund>>;

  /**
   * Listar reembolsos, uno por uno y del más nuevo al más antiguo: pide la página siguiente cuando la anterior se termina.
   */
  iterate(params?: Omit<RefundListParams, 'ending_before'>, options?: RequestOptions): AsyncIterableIterator<Refund>;

  /**
   * Crear un reembolso
   *
   * Devuelve a tu cliente un pago aprobado (`payment_authorized`), completo o una parte. Puedes hacer varios reembolsos de un pago, hasta completar su monto.
   *
   * - **Mercado Pago:** total o parcial, sin el terminal ni la tarjeta. La respuesta trae el reembolso en `succeeded`.
   *
   * - **Bci Pagos:** el día en que se aprobó el pago, el pago completo y sin la tarjeta. Desde el día siguiente, total o parcial y con la tarjeta del cliente: el terminal la pide y el reembolso se aprueba cuando el cliente la presenta. El terminal debe estar encendido y conectado. La solicitud espera su respuesta hasta 55 segundos; si todavía no llega, recibes el reembolso en `pending` y lo consultas para conocer su resultado.
   *
   * - **Getnet:** los reembolsos se gestionan directamente con Getnet.
   *
   * Cuando el reembolso no se completa recibes un error, y el intento queda entre los reembolsos del pago: en `failed`, con su motivo, o en `pending` mientras su resultado no se conoce. Consúltalo antes de reintentar, y reintenta con una `Idempotency-Key` nueva: con la misma clave recibes otra vez la respuesta del primer intento.
   *
   * El pago lleva la suma de sus reembolsos en `amount_refunded`, y pasa a `payment_refunded` cuando ya no queda nada por devolver.
   *
   * Envía siempre una [`Idempotency-Key`](https://platmia.com/docs/idempotencia): si la solicitud falla por la red, puedes repetirla sin riesgo de devolver el dinero dos veces.
   *
   * Pasa tu clave en `options.idempotencyKey`. Sin ella, el SDK genera una, que sólo protege sus propios reintentos.
   *
   * Códigos de error: `invalid_idempotency_key`, `invalid_amount`, `invalid_state`, `invalid_app`, `refunds_not_supported`, `partial_refund_not_available_yet`, `amount_above_remaining`, `refund_in_progress`, `unable_to_refund_external_payment_order`, `not_found`.
   */
  create(body: RefundCreate, options?: IdempotentRequestOptions): Promise<Refund>;

  /**
   * Obtener un reembolso
   *
   * Devuelve un reembolso con su estado actual. Es la forma de conocer el resultado de uno que quedó en `pending`.
   */
  get(id: string, params?: RefundGetParams, options?: RequestOptions): Promise<Refund>;
}

/** Los recursos de la API, con el nombre que tienen en el cliente. */
export interface Resources {
  terminals: Terminals;
  payments: Payments;
  refunds: Refunds;
}

/** Los `code` que la API responde en un error. */
export type ErrorCode = 'unauthorized' | 'not_found' | 'amount_above_remaining' | 'invalid_amount' | 'invalid_app' | 'invalid_app_credentials' | 'invalid_idempotency_key' | 'invalid_state' | 'invalid_terminal_type' | 'partial_refund_not_available_yet' | 'payment_in_progress' | 'refund_in_progress' | 'refunds_not_supported' | 'terminal_pairing_required' | 'unable_to_cancel_external_payment_order' | 'unable_to_pair_terminal' | 'unable_to_refund_external_payment_order';

/** Qué significa cada `code`. */
export declare const ERROR_CODES: Record<ErrorCode, string>;

/** Un error de tipo `authentication_error`. */
export declare class AuthenticationError extends ResponseError {}

/** Un error de tipo `invalid_request_error`. */
export declare class InvalidRequestError extends ResponseError {}

/** Un error de tipo `request_error`. */
export declare class RequestError extends ResponseError {}

/** Un error de tipo `idempotency_error`. */
export declare class IdempotencyError extends ResponseError {}

/** Un error de tipo `rate_limit_error`. */
export declare class RateLimitError extends ResponseError {}

/** Un error de tipo `api_error`. */
export declare class ApiError extends ResponseError {}
