/**
 * What is this SDK's own, beyond the cases every SDK shares (`conformance.test.js`): how it is
 * loaded, what its client refuses and what it keeps to itself.
 */

/**
 * Node
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { inspect } = require('node:util');

/**
 * Internal
 */
const sdk = require('..');
const generatedErrors = require('../src/generated/errors');
const { version } = require('../package.json');

/**
 * Helpers
 */
const { Platmia } = sdk;

// A fetch that answers what it is told and keeps what it was asked
const fakeFetch = (answer = { status: 200, body: {} }) => {
  const calls = [];
  const fetch = async (url, init) => {
    calls.push({ url, init });
    return { status: answer.status, headers: new Headers(), text: async () => JSON.stringify(answer.body) };
  };
  return { fetch, calls };
};

/**
 * Tests
 */
test('the client asks for an API Key', () => {
  assert.throws(() => new Platmia(), sdk.PlatmiaError);
  assert.throws(() => new Platmia(''), sdk.PlatmiaError);
  assert.throws(() => new Platmia({ apiKey: 'sk' }), sdk.PlatmiaError);
});

test('the address of the API is a full one', () => {
  assert.throws(() => new Platmia('sk_test', { baseUrl: 'api.platmia.com' }), sdk.PlatmiaError);
  assert.ok(new Platmia('sk_test', { baseUrl: 'http://localhost:3000/' }));
});

test('the API Key is not shown when the client is printed', () => {
  const client = new Platmia('sk_live_secret');

  assert.ok(!inspect(client, { depth: 5, showHidden: true }).includes('sk_live_secret'));
  assert.ok(!JSON.stringify(client).includes('sk_live_secret'));
});

test('every resource of the API is on the client, and payments can wait', () => {
  const client = new Platmia('sk_test');

  assert.deepEqual(Object.keys(client).sort(), ['feeRates', 'movements', 'payments', 'refunds', 'terminals', 'webhooks']);
  assert.equal(typeof client.payments.createAndWait, 'function');
  assert.equal(typeof client.payments.waitForResult, 'function');
});

test('every error the API description names is exported', () => {
  Object.keys(generatedErrors).forEach((name) => assert.equal(sdk[name], generatedErrors[name], name));
  assert.ok(new sdk.InvalidRequestError('x', {}) instanceof sdk.ResponseError);
  assert.ok(new sdk.ResponseError('x', {}) instanceof sdk.PlatmiaError);
  assert.equal(new sdk.InvalidRequestError('x', {}).name, 'InvalidRequestError');
});

test('the SDK loads with import as it does with require', () => {
  const script = `import { Platmia, ResponseError, ApiError, webhooks } from ${JSON.stringify(path.join(__dirname, '../src/index.js'))};
    console.log([typeof Platmia, typeof ResponseError, typeof ApiError, typeof webhooks.constructEvent].join());`;

  assert.equal(execFileSync(process.execPath, ['--input-type=module', '-e', script], { encoding: 'utf8' }).trim(), 'function,function,function,function');
});

test('a request says which SDK sends it, to the address the client was given', async () => {
  const { fetch, calls } = fakeFetch({ status: 200, body: { id: 'ttrx_1' } });
  const client = new Platmia('sk_test', { baseUrl: 'https://api.example.test/', fetch });

  await client.payments.get('ttrx_1');

  assert.equal(calls[0].url, 'https://api.example.test/v1/payments/ttrx_1');
  assert.match(calls[0].init.headers['User-Agent'], new RegExp(`^platmia-node/${version.replace(/\./g, '\\.')} node/`));
});

test('an object is never asked for without its id', async () => {
  const { fetch, calls } = fakeFetch();
  const client = new Platmia('sk_test', { fetch });

  // An empty id would turn the address of a payment into the address of the list
  assert.throws(() => client.payments.get(''), sdk.PlatmiaError);
  assert.throws(() => client.terminals.delete(undefined), sdk.PlatmiaError);
  assert.equal(calls.length, 0);
});

test('a request the caller abandons fails as the caller\'s abort, and is not sent again', async () => {
  const calls = [];
  const fetch = (url, { signal }) => new Promise((resolve, reject) => {
    calls.push(url);
    signal.addEventListener('abort', () => reject(new DOMException('This operation was aborted', 'AbortError')));
  });
  const client = new Platmia('sk_test', { fetch });
  const controller = new AbortController();

  const request = client.payments.get('ttrx_1', undefined, { signal: controller.signal });
  controller.abort();

  await assert.rejects(request, { name: 'AbortError' });
  assert.equal(calls.length, 1);
});

test('a wait the caller abandons ends at once, with what the caller gave up with', async () => {
  const { fetch, calls } = fakeFetch({ status: 200, body: { id: 'ttrx_1', status: 'sent_to_terminal' } });
  const client = new Platmia('sk_test', { fetch });
  const controller = new AbortController();
  const reason = new Error('la caja se cerró');

  const wait = client.payments.createAndWait({ terminal_id: 'ter_1', amount: 1000 }, { signal: controller.signal, pollInterval: 60000 });
  setImmediate(() => controller.abort(reason));

  await assert.rejects(wait, (error) => error === reason);
  // The creation, and no lookup: the pause before the first one was not sat through
  assert.equal(calls.length, 1);
});

test('the refund is given more time than any other request', async () => {
  const timeouts = [];
  const original = global.setTimeout;
  const { fetch } = fakeFetch();
  const client = new Platmia('sk_test', { fetch });
  global.setTimeout = (callback, milliseconds, ...rest) => {
    timeouts.push(milliseconds);
    return original(callback, milliseconds, ...rest);
  };
  try {
    await client.payments.create({ terminal_id: 'ter_1', amount: 1000 });
    await client.refunds.create({ payment_id: 'ttrx_1' });
    await client.refunds.create({ payment_id: 'ttrx_1' }, { timeout: 5000 });
  } finally {
    global.setTimeout = original;
  }

  assert.deepEqual(timeouts, [30000, 70000, 5000]);
});

test('a webhook is only read from the body as it arrived', () => {
  assert.throws(() => sdk.webhooks.constructEvent({ id: 'ttrx_1' }, 't=1,v1=a', 'whsec_1'), /sin interpretar/);
  assert.throws(() => sdk.webhooks.constructEvent('{}', 't=1,v1=a', ''), /secreto de firma/);
});
