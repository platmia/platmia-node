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
   * URL de tu sistema donde recibes un webhook con cada cambio de estado del pago y de sus reembolsos.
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
   * URL de tu sistema donde recibes un webhook con cada cambio de estado del pago y de sus reembolsos.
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
   * URL de tu sistema donde recibes un webhook con cada cambio de estado del pago y de sus reembolsos.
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
   * - `pending`: Todavía no se conoce su resultado, por ejemplo porque el terminal no ha respondido. Lo recibes por webhook, o consultando el reembolso.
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
 * Un movimiento de dinero de tu cuenta: un cobro, un reembolso, una bonificación, un abono a tu banco, un gasto o el costo de un reclamo. Reúne los pagos que haces con Platmia y lo que cada proveedor informa de tu cuenta, también de las ventas que no pasaron por Platmia.
 */
export interface Movement {
  /**
   * Identificador del movimiento. Comienza con `mov_`.
   */
  id: string;
  /**
   * Tipo de objeto. Siempre `movement`.
   */
  object: 'movement';
  /**
   * Cuenta a la que pertenece el movimiento.
   */
  account_id: string;
  /**
   * Monto del movimiento, sin decimales y con signo: positivo cuando el dinero va hacia ti (un cobro, una bonificación) y negativo cuando sale (un reembolso, un abono a tu banco, un gasto). Así, los movimientos de un período suman su neto. En un cobro incluye la propina.
   */
  amount: number;
  /**
   * Dónde pagó tu cliente, cuando el proveedor lo informa.
   *
   * - `in_person`: En un terminal de pago.
   * - `online`: En tu sitio web o con un link de pago.
   * - `marketplace`: En un marketplace, como Mercado Libre, que cobra su propia comisión.
   */
  channel: 'in_person' | 'online' | 'marketplace' | null;
  /**
   * Moneda del movimiento, por ejemplo `clp`.
   */
  currency: string;
  /**
   * Estado de la disputa de un cobro que tu cliente reclamó o desconoció. `null` cuando no hay disputa.
   *
   * - `mediation`: Tu cliente abrió un reclamo ante el proveedor.
   * - `chargeback_open`: Tu cliente desconoció el cobro ante su banco, y el contracargo sigue abierto.
   * - `chargeback_withheld`: El contracargo terminó y el proveedor retuvo el dinero.
   * - `chargeback_returned`: El contracargo terminó y el proveedor te devolvió el dinero.
   */
  dispute_status: 'mediation' | 'chargeback_open' | 'chargeback_withheld' | 'chargeback_returned' | null;
  /**
   * Comisión que el proveedor cobró por el cobro. En un reembolso, lo que el proveedor devolvió de esa comisión, en negativo. `null` mientras el proveedor no la informa.
   */
  fee_amount: number | null;
  /**
   * La comisión de un cobro, separada por tipo. Sólo trae los tipos que el cobro pagó.
   */
  fee_details: MovementFeeDetails | null;
  /**
   * Comisión que el cobro debió pagar según tus tarifas. Compárala con `fee_amount`. `null` cuando ninguna tarifa aplica al cobro.
   */
  fee_expected_amount: number | null;
  /**
   * Siempre `true`: los movimientos son de dinero real, y los pagos de un terminal simulado o en modo de prueba no aparecen entre ellos.
   */
  livemode: boolean;
  /**
   * Tu propia referencia del pago en el proveedor, cuando la informa. En un pago hecho con Platmia es el ID del pago.
   */
  merchant_reference: string | null;
  /**
   * Lo que recibes del movimiento, descontadas las comisiones, según el proveedor. `null` mientras no lo informa.
   */
  net_amount: number | null;
  /**
   * Cuándo se movió el dinero: la aprobación de un cobro, el momento de un reembolso o de un abono.
   */
  occurred_at: string;
  /**
   * Pago de Platmia al que pertenece el movimiento. `null` cuando la venta no se hizo con Platmia.
   */
  payment_id: string | null;
  /**
   * Datos de la tarjeta con la que se pagó, con la misma forma para todos los proveedores. `null` mientras el cliente no ha pagado.
   */
  payment_method: PaymentMethod | null;
  /**
   * Proveedor que movió el dinero, por ejemplo `mercadopago`.
   */
  provider: string | null;
  /**
   * Número del pago en el proveedor. Un cobro y sus reembolsos llevan el mismo.
   */
  provider_payment_id: string | null;
  /**
   * Número del abono en el proveedor. Sólo en un movimiento de tipo `payout`.
   */
  provider_payout_id: string | null;
  /**
   * Número de la caja donde se cobró, en el proveedor. Sólo en cobros presenciales.
   */
  provider_pos_id: string | null;
  /**
   * Número del reembolso en el proveedor.
   */
  provider_refund_id: string | null;
  /**
   * Número de la sucursal donde se cobró, en el proveedor. Sólo en cobros presenciales.
   */
  provider_store_id: string | null;
  /**
   * Última vez que el proveedor cambió sus datos del pago.
   */
  provider_updated_at: string | null;
  /**
   * Reembolso de Platmia que originó el movimiento, cuando se pidió con Platmia.
   */
  refund_id: string | null;
  /**
   * Cuándo el proveedor libera el dinero del movimiento: lo deja en tu saldo con él o, si abona directo a tu banco, lo incluye en el abono de ese día. En un reembolso, el día en que lo descuenta de lo que te paga. Cuando ya lo liberó, el momento en que lo hizo.
   */
  release_date: string | null;
  /**
   * Si el proveedor ya liberó el dinero del movimiento.
   *
   * - `pending`: Todavía no: lo libera en `release_date`.
   * - `released`: Ya lo liberó: está en tu saldo con el proveedor o en el abono a tu banco de ese día.
   */
  release_status: 'pending' | 'released' | null;
  /**
   * Cómo llegó el movimiento a Platmia.
   *
   * - `platmia`: El pago se hizo con Platmia.
   * - `provider_api`: Lo informó el proveedor: una venta o un movimiento de tu cuenta que no pasó por Platmia.
   */
  source: 'platmia' | 'provider_api';
  /**
   * Qué dinero es.
   *
   * - `charge`: Un cobro a tu cliente.
   * - `refund`: Un reembolso a tu cliente. Monto negativo.
   * - `cashback`: Dinero que el proveedor te entrega sin una venta detrás, como una bonificación. Negativo cuando retira una parte.
   * - `payout`: Un abono del proveedor a tu cuenta bancaria. Monto negativo: sale de tu saldo con el proveedor.
   * - `expense`: Un pago que hiciste con tu saldo en el proveedor, o un envío que te cobró. Positivo cuando se te devuelve.
   * - `dispute`: Lo que un reclamo de tu cliente te costó además del reembolso, como el envío de la devolución.
   */
  type: 'charge' | 'refund' | 'cashback' | 'payout' | 'expense' | 'dispute';
  /**
   * Fecha de creación.
   */
  created_at: string;
  /**
   * Fecha de la última modificación.
   */
  updated_at: string;
  /**
   * El pago del movimiento. Sólo con `expand[]=payment`.
   */
  payment?: Payment;
  /**
   * El reembolso del movimiento. Sólo con `expand[]=refund`.
   */
  refund?: Refund;
}

/**
 * Lo que se movió en un rango de días, sumado por moneda y, con `group_by`, por grupo. Cuenta el dinero de las ventas (cobros, reembolsos, bonificaciones), no los abonos a tu banco ni tus gastos.
 */
export interface MovementSummary {
  /**
   * Siempre `movement_summary`.
   */
  object: 'movement_summary';
  /**
   * Primer día del rango.
   */
  from: string;
  /**
   * Último día del rango.
   */
  to: string;
  /**
   * Cómo se agrupó el resumen. `null` cuando es un total por moneda.
   */
  group_by: string | null;
  /**
   * Una fila por moneda y, con `group_by`, por grupo.
   */
  data: MovementSummaryData[];
}

/**
 * El dinero que tus proveedores todavía no liberan, por el día en que dicen que lo harán. No depende de un rango: es todo lo que está por llegar, sin importar cuándo se cobró.
 */
export interface MovementReleaseCalendar {
  /**
   * Siempre `movement_release_calendar`.
   */
  object: 'movement_release_calendar';
  /**
   * Una fila por día, proveedor y moneda, del día más próximo al más lejano.
   */
  data: MovementReleaseCalendarData[];
}

/**
 * Lo que tienes hoy con cada proveedor: el saldo que informa y el dinero que mantiene retenido fuera de ese saldo. No depende de un rango.
 */
export interface MovementBalance {
  /**
   * Siempre `movement_balance`.
   */
  object: 'movement_balance';
  /**
   * Una fila por proveedor y moneda.
   */
  data: MovementBalanceData[];
}

/**
 * El cierre de cada día de un rango: lo que cada proveedor dejó disponible en tu saldo, lo que salió de él y si el saldo que informa el proveedor es el que corresponde.
 */
export interface MovementDailyClose {
  /**
   * Siempre `movement_daily_close`.
   */
  object: 'movement_daily_close';
  /**
   * Primer día del rango.
   */
  from: string;
  /**
   * Último día del rango.
   */
  to: string;
  /**
   * Una fila por día, proveedor y moneda, del día más reciente al más antiguo.
   */
  data: MovementDailyCloseData[];
}

/**
 * Una tarifa que acordaste con un proveedor. Con tus tarifas, cada cobro lleva la comisión que debió pagar (`fee_expected_amount`) junto a la que pagó.
 */
export interface FeeRate {
  /**
   * Identificador de la tarifa. Comienza con `frate_`.
   */
  id: string;
  /**
   * Tipo de objeto. Siempre `fee_rate`.
   */
  object: 'fee_rate';
  /**
   * Cuenta a la que pertenece la tarifa.
   */
  account_id: string;
  /**
   * Sólo en una tarifa `processing`: dónde paga el cliente. `null` para cualquiera.
   *
   * - `in_person`: En un terminal de pago.
   * - `online`: En tu sitio web o con un link de pago.
   */
  channel: 'in_person' | 'online' | null;
  /**
   * Sólo en una tarifa `processing`: el tipo de tarjeta, como en el `funding` de un pago (`credit`, `debit`, `prepaid`). `null` para cualquiera.
   */
  funding: string | null;
  /**
   * Sólo en una tarifa `financing`: el número de cuotas. `null` para cualquiera.
   */
  installments: number | null;
  /**
   * Qué comisión es.
   *
   * - `processing`: La comisión por procesar el pago. Depende de dónde paga el cliente y con qué tarjeta.
   * - `financing`: El costo de las cuotas sin interés que ofreces. Depende del número de cuotas.
   */
  kind: 'processing' | 'financing';
  /**
   * Proveedor que cobra la comisión, por ejemplo `mercadopago`.
   */
  provider: string;
  /**
   * Porcentaje del monto del cobro, con IVA incluido y hasta tres decimales: `2.37` es 2,37 %.
   */
  rate: number;
  /**
   * Primer día en que aplica la tarifa, en la zona horaria de tu cuenta. Entre dos tarifas para los mismos cobros, rige la que empieza más tarde.
   */
  starts_on: string;
  /**
   * Fecha de creación.
   */
  created_at: string;
  /**
   * Fecha de la última modificación.
   */
  updated_at: string;
}

export interface FeeRateCreate {
  /**
   * Proveedor que cobra la comisión, por ejemplo `mercadopago`.
   */
  provider: string;
  /**
   * Qué comisión es.
   *
   * - `processing`: La comisión por procesar el pago. Depende de dónde paga el cliente y con qué tarjeta.
   * - `financing`: El costo de las cuotas sin interés que ofreces. Depende del número de cuotas.
   */
  kind: 'processing' | 'financing';
  /**
   * Sólo en una tarifa `processing`: dónde paga el cliente. `null` para cualquiera.
   *
   * - `in_person`: En un terminal de pago.
   * - `online`: En tu sitio web o con un link de pago.
   */
  channel?: 'in_person' | 'online' | null;
  /**
   * Sólo en una tarifa `processing`: el tipo de tarjeta, como en el `funding` de un pago (`credit`, `debit`, `prepaid`). `null` para cualquiera.
   */
  funding?: string | null;
  /**
   * Sólo en una tarifa `financing`: el número de cuotas. `null` para cualquiera.
   */
  installments?: number | null;
  /**
   * Porcentaje del monto del cobro, con IVA incluido y hasta tres decimales: `2.37` es 2,37 %.
   */
  rate: number;
  /**
   * Primer día en que aplica la tarifa, en la zona horaria de tu cuenta. Entre dos tarifas para los mismos cobros, rige la que empieza más tarde.
   */
  starts_on: string;
}

/**
 * Las tarifas que tus cobros de los últimos 30 días parecen pagar, para que las confirmes contra lo que acordaste con cada proveedor.
 */
export interface FeeRateProposal {
  /**
   * Siempre `fee_rate_proposal`.
   */
  object: 'fee_rate_proposal';
  /**
   * Primer día de los cobros revisados.
   */
  from: string;
  /**
   * Último día de los cobros revisados.
   */
  to: string;
  /**
   * Una propuesta por cada grupo de cobros que puede tener su tarifa, del grupo con más cobros al que tiene menos.
   */
  data: FeeRateProposalData[];
}

export interface FeeRateUpdate {
  /**
   * Porcentaje del monto del cobro, con IVA incluido y hasta tres decimales: `2.37` es 2,37 %.
   */
  rate?: number;
  /**
   * Primer día en que aplica la tarifa, en la zona horaria de tu cuenta. Entre dos tarifas para los mismos cobros, rige la que empieza más tarde.
   */
  starts_on?: string;
}

/**
 * Lo que recibe tu `notification_url` cuando un pago se crea y cada vez que cambia de estado.
 */
export interface PaymentWebhookEvent {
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

/**
 * Lo que recibe la `notification_url` de un pago cuando se crea un reembolso suyo y cada vez que ese reembolso cambia de estado.
 */
export interface RefundWebhookEvent {
  /**
   * Identificador del reembolso.
   */
  id: string;
  /**
   * `refund.` seguido del estado del reembolso, por ejemplo `refund.succeeded`.
   */
  event: string;
  /**
   * El reembolso en ese momento.
   */
  data: Refund;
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

export interface MovementListParams {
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
   * Sólo los movimientos desde este día, como `AAAA-MM-DD`, en la zona horaria de tu cuenta. Envíalo junto con `to`.
   */
  from?: string;
  /**
   * Sólo los movimientos hasta este día, incluido. Envíalo junto con `from`.
   */
  to?: string;
  /**
   * Sólo el dinero que tu proveedor liberó este día, como `AAAA-MM-DD`, en la zona horaria de tu cuenta, sin importar cuándo se cobró. Con `type=charge` son los cobros que cuenta el cierre diario de ese día.
   */
  released_on?: string;
  /**
   * Sólo los movimientos de este tipo.
   */
  type?: 'charge' | 'refund' | 'cashback' | 'payout' | 'expense' | 'dispute';
  /**
   * Sólo los movimientos de este canal.
   */
  channel?: 'in_person' | 'online' | 'marketplace';
  /**
   * Sólo los movimientos de este origen.
   */
  source?: 'platmia' | 'provider_api';
  /**
   * Sólo los cobros según cómo resultó la comparación de su comisión con tus tarifas: `differs`, la comisión cobrada no es la esperada; `unchecked`, el proveedor informó la comisión y ninguna tarifa aplica al cobro.
   */
  fee_check?: 'differs' | 'unchecked';
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface MovementSummaryParams {
  /**
   * Primer día del rango, como `AAAA-MM-DD`, en la zona horaria de tu cuenta.
   */
  from: string;
  /**
   * Último día del rango, incluido. Un rango abarca hasta 366 días.
   */
  to: string;
  /**
   * Agrupa el resumen por día, por canal o por origen de los movimientos. Sin él recibes un total por moneda.
   */
  group_by?: 'day' | 'channel' | 'source';
}

export interface MovementDailyCloseParams {
  /**
   * Primer día del rango, como `AAAA-MM-DD`, en la zona horaria de tu cuenta.
   */
  from: string;
  /**
   * Último día del rango, incluido. Un rango abarca hasta 366 días.
   */
  to: string;
}

export interface MovementGetParams {
  /**
   * Objetos relacionados que quieres recibir completos, por ejemplo `expand[]=terminal`.
   */
  expand?: string[];
  /**
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface FeeRateListParams {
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
   * Campos que no quieres recibir, por ejemplo `exclude[]=payment_method`.
   */
  exclude?: string[];
}

export interface FeeRateGetParams {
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
 * La comisión de un cobro, separada por tipo. Sólo trae los tipos que el cobro pagó.
 */
export interface MovementFeeDetails {
  /**
   * Comisión por procesar el pago.
   */
  processing?: number;
  /**
   * Costo de las cuotas sin interés que ofreces a tus clientes.
   */
  financing?: number;
  /**
   * Comisión del marketplace donde se hizo la venta.
   */
  marketplace?: number;
  /**
   * Otros cargos del proveedor.
   */
  other?: number;
}

/**
 * Los totales de un grupo.
 */
export interface MovementSummaryData {
  /**
   * El grupo: un día (`2026-12-24`), un canal (`channel`) o un origen (`source`) de los movimientos. `null` sin `group_by`.
   */
  key: string | null;
  /**
   * Moneda de los montos.
   */
  currency: string;
  /**
   * Número de cobros.
   */
  charge_count: number;
  /**
   * Suma de los cobros.
   */
  charge_amount: number;
  /**
   * Número de reembolsos.
   */
  refund_count: number;
  /**
   * Suma de los reembolsos, en negativo.
   */
  refund_amount: number;
  /**
   * Lo que los reembolsos devolvieron de las comisiones, en negativo.
   */
  refund_fee_amount: number;
  /**
   * Número de bonificaciones recibidas.
   */
  cashback_count: number;
  /**
   * Bonificaciones recibidas, menos lo que el proveedor retiró de ellas.
   */
  cashback_amount: number;
  /**
   * Cobros cuya comisión ya informó el proveedor.
   */
  completed_count: number;
  /**
   * Suma de esos cobros.
   */
  completed_amount: number;
  /**
   * Comisiones de los cobros.
   */
  fee_amount: number;
  /**
   * De ellas, por procesar los pagos.
   */
  processing_fee_amount: number;
  /**
   * De ellas, por cuotas sin interés.
   */
  financing_fee_amount: number;
  /**
   * De ellas, comisiones de marketplaces.
   */
  marketplace_fee_amount: number;
  /**
   * De ellas, otros cargos.
   */
  other_fee_amount: number;
  /**
   * Cobros cuya comisión se comparó con tus tarifas.
   */
  fee_checked_count: number;
  /**
   * Cobros que pagaron más comisión que la de tus tarifas.
   */
  fee_overcharged_count: number;
  /**
   * Cuánto más pagaron.
   */
  fee_overcharged_amount: number;
  /**
   * Cobros que pagaron menos comisión que la de tus tarifas.
   */
  fee_undercharged_count: number;
  /**
   * Cuánto menos pagaron.
   */
  fee_undercharged_amount: number;
  /**
   * Cobros presenciales o en línea con comisión informada y sin una tarifa que les aplique.
   */
  fee_unchecked_count: number;
  /**
   * Neto de todos los movimientos: lo que el rango te deja después de comisiones y reembolsos.
   */
  net_amount: number;
  /**
   * Parte de ese neto que el proveedor todavía no libera.
   */
  pending_release_amount: number;
  /**
   * Cobros en disputa.
   */
  disputed_count: number;
  /**
   * Suma de los cobros en disputa.
   */
  disputed_amount: number;
}

/**
 * Lo que un proveedor libera en un día.
 */
export interface MovementReleaseCalendarData {
  /**
   * Día de la liberación, en la zona horaria de tu cuenta.
   */
  date: string;
  /**
   * Proveedor que libera el dinero.
   */
  provider: string;
  /**
   * Moneda del monto.
   */
  currency: string;
  /**
   * Número de cobros que se liberan ese día.
   */
  charge_count: number;
  /**
   * Neto que se libera ese día.
   */
  net_amount: number;
  /**
   * `true` cuando el día ya pasó y el proveedor no informa la liberación.
   */
  overdue: boolean;
}

/**
 * Lo que tienes con un proveedor.
 */
export interface MovementBalanceData {
  /**
   * Proveedor que tiene el dinero.
   */
  provider: string;
  /**
   * Moneda de los montos.
   */
  currency: string;
  /**
   * Último día del que el proveedor informó su saldo, en la zona horaria de tu cuenta.
   */
  date: string;
  /**
   * Saldo que el proveedor informa al cierre de ese día: lo que puedes usar o recibir en tu banco.
   */
  balance_amount: number;
  /**
   * Dinero que el proveedor retiene por reclamos de tus clientes que siguen abiertos. Vuelve a tu saldo si el reclamo se resuelve a tu favor.
   */
  dispute_held_amount: number;
  /**
   * Dinero que el proveedor ya apartó de tu saldo para abonos a tu banco que todavía no envía.
   */
  payout_held_amount: number;
}

/**
 * El cierre de un día con un proveedor.
 */
export interface MovementDailyCloseData {
  /**
   * El día, en la zona horaria de tu cuenta.
   */
  date: string;
  /**
   * Proveedor del cierre.
   */
  provider: string;
  /**
   * Moneda de los montos.
   */
  currency: string;
  /**
   * Cobros que el proveedor liberó ese día.
   */
  charge_count: number;
  /**
   * Neto de esos cobros.
   */
  charge_net_amount: number;
  /**
   * Reembolsos que descontó ese día.
   */
  refund_count: number;
  /**
   * Lo que esos reembolsos descontaron, en negativo.
   */
  refund_net_amount: number;
  /**
   * Bonificaciones del día, menos lo que el proveedor retiró de ellas.
   */
  cashback_net_amount: number;
  /**
   * Lo que el día dejó disponible: cobros liberados, menos reembolsos, más bonificaciones.
   */
  net_amount: number;
  /**
   * Abonos a tu banco hechos ese día.
   */
  payout_count: number;
  /**
   * Suma de esos abonos, en negativo.
   */
  payout_amount: number;
  /**
   * Lo que pagaste con tu saldo ese día, menos lo que se te devolvió.
   */
  expense_amount: number;
  /**
   * Lo que los reclamos de tus clientes costaron ese día, además de sus reembolsos.
   */
  dispute_amount: number;
  /**
   * Saldo que el proveedor informa al terminar el día. `null` cuando no lo informa.
   */
  balance_amount: number | null;
  /**
   * Lo que el proveedor apartó ese día para un abono que todavía no envía (negativo), o devolvió al saldo al enviarlo (positivo).
   */
  payout_reserve_amount: number;
  /**
   * Lo que el proveedor retuvo ese día por reclamos abiertos (negativo), o devolvió al cerrarlos (positivo).
   */
  dispute_reserve_amount: number;
  /**
   * Saldo que corresponde: el del día anterior, más lo que el día dejó, menos lo que salió. `null` sin el saldo del día o del día anterior.
   */
  expected_balance_amount: number | null;
  /**
   * Cuánto se aleja el saldo informado del que corresponde.
   */
  balance_difference_amount: number | null;
  /**
   * `true` cuando esa diferencia es más que un redondeo: un día para revisar.
   */
  balance_differs: boolean;
  /**
   * `true` cuando el proveedor abona directo a tu banco lo que libera cada día, sin mantener un saldo: `net_amount` es lo que abonó por ese día.
   */
  direct_deposit: boolean;
}

/**
 * La tarifa que pagó la mayoría de los cobros de un grupo.
 */
export interface FeeRateProposalData {
  /**
   * Qué comisión es.
   *
   * - `processing`: La comisión por procesar el pago. Depende de dónde paga el cliente y con qué tarjeta.
   * - `financing`: El costo de las cuotas sin interés que ofreces. Depende del número de cuotas.
   */
  kind: 'processing' | 'financing';
  /**
   * Proveedor que cobra la comisión, por ejemplo `mercadopago`.
   */
  provider: string;
  /**
   * Sólo en una tarifa `processing`: dónde paga el cliente. `null` para cualquiera.
   *
   * - `in_person`: En un terminal de pago.
   * - `online`: En tu sitio web o con un link de pago.
   */
  channel: 'in_person' | 'online' | null;
  /**
   * Sólo en una tarifa `processing`: el tipo de tarjeta, como en el `funding` de un pago (`credit`, `debit`, `prepaid`). `null` para cualquiera.
   */
  funding: string | null;
  /**
   * Sólo en una tarifa `financing`: el número de cuotas. `null` para cualquiera.
   */
  installments: number | null;
  /**
   * Porcentaje del monto del cobro, con IVA incluido y hasta tres decimales: `2.37` es 2,37 %.
   */
  rate: number;
  /**
   * Cobros del grupo que pagaron esa tarifa.
   */
  charge_count: number;
  /**
   * Cobros del grupo.
   */
  total_count: number;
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
   * - **Mercado Pago:** total o parcial, sin el terminal ni la tarjeta. La respuesta trae el reembolso en `succeeded`, o en `pending` cuando Mercado Pago todavía no lo confirma.
   *
   * - **Bci Pagos:** el día en que se aprobó el pago, el pago completo y sin la tarjeta. Desde el día siguiente, total o parcial y con la tarjeta del cliente: el terminal la pide y el reembolso se aprueba cuando el cliente la presenta. El terminal debe estar encendido y conectado. La solicitud espera su respuesta hasta 55 segundos; si todavía no llega, recibes el reembolso en `pending`.
   *
   * - **Getnet:** los reembolsos se gestionan directamente con Getnet.
   *
   * El resultado de un reembolso en `pending` lo recibes por [webhook](https://platmia.com/docs/webhooks), como `refund.succeeded` o `refund.failed`, o consultando el reembolso.
   *
   * Cuando el reembolso no se completa recibes un error, y el intento queda entre los reembolsos del pago con su estado y, si falló, su motivo. Consúltalo antes de reintentar, y reintenta con una `Idempotency-Key` nueva: con la misma clave recibes otra vez la respuesta del primer intento.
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
   * Devuelve un reembolso con su estado actual. Es la forma de conocer el resultado de uno que quedó en `pending` cuando no usas webhooks.
   */
  get(id: string, params?: RefundGetParams, options?: RequestOptions): Promise<Refund>;
}

/**
 * Conciliación: cada movimiento de dinero de tu cuenta con lo que tus proveedores informan de él, y sus resúmenes. Se habilita por cuenta; sin ella, estas rutas responden 404.
 */
export interface Movements {
  /**
   * Listar movimientos
   *
   * Los movimientos de dinero de tu cuenta, del dinero más reciente al más antiguo: se ordenan por `occurred_at`, el momento en que el dinero se movió. Combina los filtros para llegar a lo que buscas, por ejemplo los cobros de un día cuya comisión no es la de tus tarifas, o los cobros que tu proveedor liberó un día.
   *
   * Códigos de error: `invalid_date_range`.
   */
  list(params?: MovementListParams, options?: RequestOptions): Promise<List<Movement>>;

  /**
   * Listar movimientos, uno por uno y del más nuevo al más antiguo: pide la página siguiente cuando la anterior se termina.
   */
  iterate(params?: Omit<MovementListParams, 'ending_before'>, options?: RequestOptions): AsyncIterableIterator<Movement>;

  /**
   * Resumen de movimientos
   *
   * Suma lo que se movió en un rango de días: cuánto cobraste, cuánto devolviste, cuánto te cobraron de comisión y de qué tipo, cuánto recibes y cuánto de eso falta por liberar. También cuenta los cobros que pagaron más o menos comisión que la de tus tarifas. Con `group_by` recibes una fila por día, por canal o por origen.
   *
   * Códigos de error: `invalid_date_range`, `invalid_group_by`.
   */
  summary(params: MovementSummaryParams, options?: RequestOptions): Promise<MovementSummary>;

  /**
   * Calendario de liberaciones
   *
   * El dinero que tus proveedores todavía no liberan, por el día en que lo harán: lo que vas a recibir y cuándo. Un día que ya pasó viene marcado con `overdue`.
   */
  releases(options?: RequestOptions): Promise<MovementReleaseCalendar>;

  /**
   * Saldo en tus proveedores
   *
   * Lo que tienes hoy con cada proveedor: el saldo que informa al cierre del último día y, aparte de ese saldo, el dinero que retiene por reclamos abiertos y el que ya apartó para abonos a tu banco que todavía no envía.
   */
  balance(options?: RequestOptions): Promise<MovementBalance>;

  /**
   * Cierre diario
   *
   * El cierre de cada día de un rango, por proveedor: lo que el día dejó disponible en tu saldo, los abonos a tu banco, lo que pagaste con tu saldo y lo que el proveedor retuvo por reclamos. Cada día compara el saldo que informa el proveedor con el que corresponde, y marca con `balance_differs` los días para revisar.
   *
   * Códigos de error: `invalid_date_range`.
   */
  dailyClose(params: MovementDailyCloseParams, options?: RequestOptions): Promise<MovementDailyClose>;

  /**
   * Obtener un movimiento
   *
   * Devuelve un movimiento. Con `expand[]=payment` o `expand[]=refund` recibes también el pago o el reembolso de Platmia al que pertenece.
   */
  get(id: string, params?: MovementGetParams, options?: RequestOptions): Promise<Movement>;
}

/**
 * Conciliación: las tarifas que acordaste con tus proveedores, contra las que se compara la comisión de cada cobro. Se habilita por cuenta; sin ella, estas rutas responden 404.
 */
export interface FeeRates {
  /**
   * Listar tarifas
   *
   * Las tarifas de tu cuenta, de la más nueva a la más antigua.
   */
  list(params?: FeeRateListParams, options?: RequestOptions): Promise<List<FeeRate>>;

  /**
   * Listar tarifas, uno por uno y del más nuevo al más antiguo: pide la página siguiente cuando la anterior se termina.
   */
  iterate(params?: Omit<FeeRateListParams, 'ending_before'>, options?: RequestOptions): AsyncIterableIterator<FeeRate>;

  /**
   * Crear una tarifa
   *
   * Registra una tarifa que acordaste con un proveedor. Desde ese momento, cada cobro al que aplica lleva en `fee_expected_amount` la comisión que debió pagar, también los cobros anteriores desde `starts_on`.
   *
   * Una tarifa `processing` puede decir a qué cobros aplica con `channel` y `funding`; una `financing`, con `installments`. Lo que dejas vacío vale para cualquiera, y para un cobro rige la tarifa que más dice de él.
   *
   * Cuando tu proveedor cambia una tarifa, crea otra con su nuevo `starts_on`: la anterior sigue valiendo para los cobros de antes.
   *
   * Códigos de error: `fee_rate_already_exists`.
   */
  create(body: FeeRateCreate, options?: RequestOptions): Promise<FeeRate>;

  /**
   * Proponer tarifas
   *
   * Las tarifas que tus cobros de los últimos 30 días parecen pagar: para cada grupo de cobros que puede tener su tarifa, la que pagó la mayoría. Úsala como punto de partida y confírmala contra lo que acordaste con tu proveedor antes de crear cada tarifa.
   */
  proposal(options?: RequestOptions): Promise<FeeRateProposal>;

  /**
   * Obtener una tarifa
   *
   * Devuelve una tarifa.
   */
  get(id: string, params?: FeeRateGetParams, options?: RequestOptions): Promise<FeeRate>;

  /**
   * Actualizar una tarifa
   *
   * Corrige el porcentaje de una tarifa o el día desde el que aplica. La comisión esperada de tus cobros se vuelve a calcular. Para otros cobros (otro canal, otro tipo de tarjeta, otro número de cuotas), crea otra tarifa.
   *
   * Códigos de error: `fee_rate_already_exists`.
   */
  update(id: string, body: FeeRateUpdate, options?: RequestOptions): Promise<FeeRate>;

  /**
   * Eliminar una tarifa
   *
   * Elimina una tarifa. Los cobros a los que aplicaba dejan de compararse con ella.
   */
  delete(id: string, options?: RequestOptions): Promise<FeeRate>;
}

/** Los recursos de la API, con el nombre que tienen en el cliente. */
export interface Resources {
  terminals: Terminals;
  payments: Payments;
  refunds: Refunds;
  movements: Movements;
  feeRates: FeeRates;
}

/** Los `code` que la API responde en un error. */
export type ErrorCode = 'unauthorized' | 'not_found' | 'amount_above_remaining' | 'fee_rate_already_exists' | 'invalid_amount' | 'invalid_app' | 'invalid_app_credentials' | 'invalid_date_range' | 'invalid_group_by' | 'invalid_idempotency_key' | 'invalid_state' | 'invalid_terminal_type' | 'partial_refund_not_available_yet' | 'payment_in_progress' | 'refund_in_progress' | 'refunds_not_supported' | 'terminal_pairing_required' | 'unable_to_cancel_external_payment_order' | 'unable_to_pair_terminal' | 'unable_to_refund_external_payment_order';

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
