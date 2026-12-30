/**
 * The whole flow against the real API, with a simulated terminal: no device, no money.
 *
 *   PLATMIA_API_KEY=… node examples/simulated.js
 *
 * It creates a simulated terminal, charges it three times (approved, rejected, never answered
 * and then canceled), refunds part of the approved payment and deletes the terminal.
 * `PLATMIA_BASE_URL` points it at another API, for example a local one.
 */
/* eslint-disable no-console -- an example prints what it does */
const { Platmia, WaitTimeoutError } = require('..');

const platmia = new Platmia(process.env.PLATMIA_API_KEY, { baseUrl: process.env.PLATMIA_BASE_URL });

// The amount decides what a simulated terminal answers
const REJECTED_AMOUNT = 4001;
const UNANSWERED_AMOUNT = 4002;

const main = async () => {
  const terminal = await platmia.terminals.create({ type: 'simulated', description: 'SDK de Node.js: ejemplo' });
  console.log('Terminal', terminal.id);

  try {
    const approved = await platmia.payments.createAndWait({ terminal_id: terminal.id, amount: 15990, description: 'Pago aprobado' });
    console.log('Aprobado:', approved.id, approved.status, approved.payment_method);

    const rejected = await platmia.payments.createAndWait({ terminal_id: terminal.id, amount: REJECTED_AMOUNT, description: 'Pago rechazado' });
    console.log('Rechazado:', rejected.id, rejected.status);

    try {
      await platmia.payments.createAndWait({ terminal_id: terminal.id, amount: UNANSWERED_AMOUNT, description: 'Sin respuesta' }, { waitTimeout: 8000 });
    } catch (error) {
      if (!(error instanceof WaitTimeoutError)) {
        throw error;
      }
      const canceled = await platmia.payments.cancel(error.payment.id);
      console.log('Sin respuesta, cancelado:', canceled.id, canceled.status);
    }

    const refund = await platmia.refunds.create({ payment_id: approved.id, amount: 5000, reason: 'Ejemplo' });
    const refunded = await platmia.payments.get(approved.id);
    console.log('Reembolso:', refund.id, refund.status, 'reembolsado:', refunded.amount_refunded);
  } finally {
    await platmia.terminals.delete(terminal.id);
    console.log('Terminal eliminado');
  }
};

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
