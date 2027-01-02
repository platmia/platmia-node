# Platmia para Node.js

El SDK oficial de la [API de Platmia](https://platmia.com/docs). Cobra en terminales de pago (POS) de Mercado Pago, Getnet y Bci Pagos con una sola integración: creas un pago, el terminal le cobra a tu cliente y recibes el resultado.

## Instalación

```bash
npm install @platmia/sdk
```

Funciona con Node.js 18 o superior, no instala nada más e incluye sus tipos para TypeScript.

## Tu primer pago

Copia tu API Key desde el [panel de Platmia](https://admin.platmia.com/), en **Desarrolladores → API Keys**, y úsala sólo desde tu servidor.

```js
const { Platmia } = require('@platmia/sdk');

const platmia = new Platmia(process.env.PLATMIA_API_KEY);

// Un terminal simulado: se comporta como uno real, responde solo y no mueve dinero
const terminal = await platmia.terminals.create({ type: 'simulated', description: 'Terminal de pruebas' });

const payment = await platmia.payments.createAndWait(
  { terminal_id: terminal.id, amount: 15990, description: 'Pedido 1042' },
  { idempotencyKey: 'pedido-1042' },
);

if (payment.status === 'payment_authorized') {
  // El cliente pagó: entrega el pedido
}
```

`createAndWait` envía el pago al terminal y espera a que el cliente pague. Responde el pago cuando ya tiene un resultado:

| `status` | Qué pasó |
| --- | --- |
| `payment_authorized` | El cliente pagó. Es el único estado que confirma el pago. |
| `payment_rejected` | El pago no se concretó: la tarjeta fue rechazada, se canceló en el terminal o el terminal dejó de responder. |
| `canceled` | Cancelaste el pago desde la API. |
| `started` | El terminal no pudo recibir el pago: está apagado, sin conexión u ocupado. Revísalo y crea un pago nuevo. |

Con el terminal simulado, el monto decide el resultado: `4001` es un pago rechazado, `4002` un terminal que nunca responde y cualquier otro un pago aprobado. Más en [Pruebas](https://platmia.com/docs/pruebas).

### Cuánto esperar

`createAndWait` espera hasta 5 minutos. Si el resultado no llega, lanza `WaitTimeoutError` con el pago, que sigue vivo en el terminal: cancélalo o sigue esperando.

```js
const { WaitTimeoutError } = require('@platmia/sdk');

try {
  await platmia.payments.createAndWait(
    { terminal_id: terminal.id, amount: 15990 },
    { idempotencyKey: 'pedido-1042', waitTimeout: 90000 },
  );
} catch (error) {
  if (error instanceof WaitTimeoutError) {
    await platmia.payments.cancel(error.payment.id);
    // o: await platmia.payments.waitForResult(error.payment.id);
  } else {
    throw error;
  }
}
```

Si prefieres no esperar en la misma llamada, crea el pago con `payments.create` y entérate del resultado por [webhook](#webhooks).

## Idempotencia

Al crear un pago o un reembolso, pasa tu propia clave en `idempotencyKey`, por ejemplo el número de tu pedido. Si repites la solicitud con la misma clave recibes lo ya creado: nunca se cobra ni se devuelve dos veces.

```js
await platmia.refunds.create(
  { payment_id: payment.id, amount: 5000, reason: 'Cambio de talla' },
  { idempotencyKey: 'devolucion-1042-1' },
);
```

La clave lleva letras sin acento, números y signos. Cuando no pasas una, el SDK genera la suya para que sus propios reintentos sean seguros.

## Webhooks

Platmia avisa a la `notification_url` de un pago cada vez que el pago o uno de sus reembolsos cambia de estado. `constructEvent` comprueba que la solicitud viene de Platmia y responde el evento. Necesita el cuerpo tal como llegó, sin interpretar, y el secreto de firma de tu cuenta: **Desarrolladores → Webhooks**, en el panel.

```js
const express = require('express');
const { Platmia, SignatureVerificationError } = require('@platmia/sdk');

const platmia = new Platmia(process.env.PLATMIA_API_KEY);
const app = express();

app.post('/webhooks/platmia', express.raw({ type: 'application/json' }), (req, res) => {
  let event;
  try {
    event = platmia.webhooks.constructEvent(req.body, req.get('X-Platmia-Signature'), process.env.PLATMIA_WEBHOOK_SECRET);
  } catch (error) {
    if (error instanceof SignatureVerificationError) {
      return res.sendStatus(400);
    }
    throw error;
  }

  // event.event es `payment.` o `refund.` y el estado; event.data es el pago o el reembolso
  if (event.event === 'payment.payment_authorized') {
    // Guarda el evento y procésalo después de responder
  }
  return res.sendStatus(200);
});
```

## Listas

`list` responde una página; `iterate` recorre todos los objetos, del más nuevo al más antiguo, y pide cada página cuando la necesita.

```js
const page = await platmia.payments.list({ limit: 50 });
console.log(page.data.length, page.has_more);

for await (const refund of platmia.refunds.iterate({ payment_id: payment.id })) {
  console.log(refund.id, refund.status);
}
```

Con `expand` recibes completo un objeto relacionado, y con `exclude` dejas fuera los campos que no usas:

```js
const withTerminal = await platmia.payments.get(payment.id, { expand: ['terminal'] });
console.log(withTerminal.terminal.description);
```

## Conciliación

Con [Conciliación](https://platmia.com/docs/conciliacion) activa en tu cuenta, `movements` responde cada movimiento de dinero con lo que tu proveedor informa de él (su comisión, su neto, cuándo se libera), y `feeRates` guarda las tarifas que acordaste, contra las que se compara la comisión de cada cobro.

```js
// Lo que diciembre dejó, y cuánto de eso falta por liberar
const summary = await platmia.movements.summary({ from: '2026-12-01', to: '2026-12-31' });
console.log(summary.data[0].net_amount, summary.data[0].pending_release_amount);

// Los días cuyo saldo en el proveedor no cuadra
const close = await platmia.movements.dailyClose({ from: '2026-12-01', to: '2026-12-31' });
console.log(close.data.filter((day) => day.balance_differs).map((day) => day.date));

// Lo que abonó a tu banco, día por día, un proveedor que abona directo
console.log(close.data.filter((day) => day.direct_deposit).map((day) => [day.date, day.net_amount]));

// Los cobros que tu proveedor liberó un día, sin importar cuándo se cobraron
const released = await platmia.movements.list({ type: 'charge', released_on: '2026-12-31' });
console.log(released.data.length, released.has_more);

// Los cobros que no pagaron la comisión de tus tarifas
for await (const movement of platmia.movements.iterate({ type: 'charge', fee_check: 'differs' })) {
  console.log(movement.id, movement.fee_amount, movement.fee_expected_amount);
}
```

## Errores

Cuando la API responde con un error, el SDK lanza un `ResponseError` de la clase de su `type`. Trae el `code`, que es estable y puedes usar en tu código, y el `requestId`, que nos ayuda a encontrar tu solicitud si escribes a soporte.

```js
const { InvalidRequestError, ConnectionError } = require('@platmia/sdk');

try {
  await platmia.payments.cancel(payment.id);
} catch (error) {
  if (error instanceof InvalidRequestError && error.code === 'invalid_state') {
    // El pago ya terminó: no hay nada que cancelar
  } else if (error instanceof ConnectionError) {
    // No hubo respuesta: consulta el pago antes de decidir
  } else {
    throw error;
  }
}
```

| Clase | Cuándo |
| --- | --- |
| `InvalidRequestError` | La solicitud no es válida, o el objeto no existe. `code` dice por qué y `messages` qué campo. |
| `AuthenticationError` | Falta la API Key o no es válida. |
| `IdempotencyError` | La clave de idempotencia ya se usó para otra solicitud. |
| `RateLimitError` | Demasiadas solicitudes. |
| `ApiError` | Algo falló del lado de Platmia. |
| `ConnectionError` | No fue posible comunicarse con la API, o no respondió a tiempo. |
| `WaitTimeoutError` | La espera de un pago terminó sin su resultado. Trae el pago, que sigue vivo. |
| `SignatureVerificationError` | Un webhook cuya firma falta, no coincide o es demasiado antigua. |

Todas extienden `PlatmiaError`. El significado de cada `code` está en [Errores](https://platmia.com/docs/errores) y en `ERROR_CODES`.

## Reintentos y tiempos de espera

El SDK reintenta por ti, hasta 2 veces y con una pausa creciente, lo que es seguro repetir: las consultas, las actualizaciones, y la creación de un pago o de un reembolso, que viajan con su clave de idempotencia. Cada solicitud espera hasta 30 segundos; un reembolso, hasta 70, porque en algunos terminales el cliente debe presentar su tarjeta. Si la API pide una pausa antes de reintentar, el SDK la respeta cuando es de hasta 8 segundos; con una mayor, recibes el error de inmediato.

```js
const platmia = new Platmia(process.env.PLATMIA_API_KEY, { maxRetries: 3, timeout: 20000 });

// O sólo para una solicitud
await platmia.payments.get(payment.id, undefined, { maxRetries: 0, timeout: 5000 });
```

## TypeScript y módulos ES

```ts
import { Platmia } from '@platmia/sdk';
import type { Payment, Terminal } from '@platmia/sdk';
```

Los tipos describen cada objeto, parámetro y estado de la API, con la misma documentación que la [referencia](https://platmia.com/docs/api/pagos).

## Documentación

- [Inicio rápido](https://platmia.com/docs/inicio-rapido)
- [Ciclo de vida de un pago](https://platmia.com/docs/ciclo-de-vida)
- [Proveedores](https://platmia.com/docs/proveedores): qué ofrece cada uno
- [Conciliación](https://platmia.com/docs/conciliacion): lo que tus proveedores te cobraron, te deben y te pagaron
- [Referencia de la API](https://platmia.com/docs/api/terminales)
