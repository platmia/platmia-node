/**
 * The type declarations, used as an integrator would. Nothing here runs: `tsc -p node/test`
 * fails when the declarations stop describing the SDK, or stop compiling.
 */
import {
  ApiError, ConnectionError, InvalidRequestError, Platmia, ResponseError, WaitTimeoutError, webhooks,
} from '@platmia/sdk';
import type {
  ErrorCode, FeeRate, List, MovementSummary, Payment, Refund, Terminal, Terminals, WebhookEvent,
} from '@platmia/sdk';

const platmia = new Platmia('sk_test', { timeout: 10000, maxRetries: 1 });

export const charge = async (terminalId: string): Promise<Payment['status']> => {
  const payment = await platmia.payments.createAndWait(
    { terminal_id: terminalId, amount: 15990, description: 'Pedido 1042' },
    { idempotencyKey: 'pedido-1042', waitTimeout: 60000, pollInterval: 1000 },
  );
  if (payment.status === 'payment_authorized') {
    const last4: string | null | undefined = payment.payment_method?.last4;
    return last4 ? payment.status : 'started';
  }
  // @ts-expect-error a status the API does not have
  if (payment.status === 'paid') {
    return 'started';
  }
  return payment.status;
};

export const read = async (): Promise<void> => {
  const page: List<Terminal> = await platmia.terminals.list({ limit: 10, expand: ['account'] });
  const first: Terminal | undefined = page.data[0];
  const testMode: boolean | undefined = first?.service_config?.test_mode;

  for await (const refund of platmia.refunds.iterate({ payment_id: 'ttrx_1', status: 'succeeded' })) {
    const amount: number = refund.amount;
    // Another object arrives only when it is asked for with expand
    const payment: Payment | undefined = refund.payment;
    void [amount, payment, testMode];
  }

  const payment = await platmia.payments.get('ttrx_1', { expand: ['terminal'] }, { signal: new AbortController().signal });
  const terminalName: string | null | undefined = payment.terminal?.description;
  const waited: Payment = await platmia.payments.waitForResult(payment.id, { waitTimeout: 1000 });
  const canceled: Payment = await platmia.payments.cancel(payment.id);
  const refund: Refund = await platmia.refunds.create({ payment_id: payment.id, amount: 5000 }, { idempotencyKey: 'devolucion-1' });
  const paired: Terminal = await platmia.terminals.pair('ter_1', { code: '48213' });
  void [terminalName, waited, canceled, refund, paired];

  const terminals: Terminals = platmia.terminals;
  // @ts-expect-error only what creates a payment or a refund takes an Idempotency-Key
  await terminals.create({ type: 'simulated' }, { idempotencyKey: 'terminal-1' });
  // @ts-expect-error iterate walks from the newest to the oldest: it starts after an object, never before one
  platmia.payments.iterate({ ending_before: 'ttrx_1' });
  // @ts-expect-error a wait sends each lookup once: there is nothing to retry
  await platmia.payments.waitForResult(payment.id, { maxRetries: 3 });
  // @ts-expect-error a payment needs its terminal and its amount
  await platmia.payments.create({ amount: 1000 });
  // @ts-expect-error a list has no such filter
  await platmia.payments.list({ status: 'succeeded' });
};

export const reconcile = async (): Promise<string[]> => {
  const summary: MovementSummary = await platmia.movements.summary({ from: '2026-12-01', to: '2026-12-31', group_by: 'day' });
  const net: number = summary.data.reduce((total, row) => total + row.net_amount, 0);
  const close = await platmia.movements.dailyClose({ from: '2026-12-01', to: '2026-12-31' });
  const rate: FeeRate = await platmia.feeRates.create({
    provider: 'mercadopago', kind: 'processing', channel: 'in_person', rate: 2.37, starts_on: '2026-10-01',
  });

  for await (const movement of platmia.movements.iterate({ type: 'charge', fee_check: 'differs' })) {
    // What the charge paid and what it should have paid
    const fees: Array<number | null> = [movement.fee_amount, movement.fee_expected_amount];
    const processing: number | undefined = movement.fee_details?.processing;
    void [fees, processing, net];
  }

  // @ts-expect-error a summary is of a range of days
  await platmia.movements.summary();
  // @ts-expect-error a rate is a number
  await platmia.feeRates.update(rate.id, { rate: '2.5' });
  // @ts-expect-error a rate keeps its provider: another provider is another rate
  await platmia.feeRates.update(rate.id, { provider: 'getnet' });
  return close.data.filter((day) => day.balance_differs).map((day) => day.date);
};

export const receive = (rawBody: Buffer, header: string | undefined): WebhookEvent => {
  const event = webhooks.constructEvent(rawBody, header, 'whsec_1', { tolerance: 600 });
  // `data.object` tells a payment's event from a refund's
  const status: Payment['status'] | Refund['status'] = event.data.object === 'refund' ? event.data.status : event.data.status;
  const refundedAmount: number = event.data.object === 'refund' ? event.data.amount : event.data.amount_refunded;
  void [status, refundedAmount, platmia.webhooks.constructEvent(rawBody.toString('utf8'), header, 'whsec_1')];
  return event;
};

export const explain = (error: unknown): string => {
  if (error instanceof WaitTimeoutError) {
    return error.payment.id;
  }
  if (error instanceof InvalidRequestError && error.code === 'invalid_state') {
    return error.messages.join(', ');
  }
  if (error instanceof ApiError || error instanceof ConnectionError) {
    return error.message;
  }
  if (error instanceof ResponseError) {
    const code: ErrorCode | string | null = error.code;
    return `${error.status} ${code} ${error.requestId}`;
  }
  throw error;
};
