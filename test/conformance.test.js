/**
 * Runs the cases every SDK must pass (`sdks/conformance`) with this SDK. The cases are data in
 * neutral terms: this file only translates them into calls of the Node SDK.
 */

/**
 * Node
 */
const { test } = require('node:test');
const assert = require('node:assert/strict');

/**
 * Internal
 */
const conformance = require('../../conformance/server');
const samples = require('../../samples.json');
const sdk = require('..');

/**
 * Helpers
 */
// A case gives durations in seconds; the options of this SDK take milliseconds (a webhook's `tolerance` stays in seconds)
const MILLISECOND_OPTIONS = ['timeout', 'wait_timeout', 'poll_interval'];

const toCamelCase = (name) => name.replace(/_([a-z])/g, (match, letter) => letter.toUpperCase());
const toPascalCase = (name) => toCamelCase(`_${name}`);
const toOptions = (options) => Object.fromEntries(Object.entries(options).map(([name, value]) => [
  toCamelCase(name),
  MILLISECOND_OPTIONS.includes(name) ? value * 1000 : value,
]));

const post = async (url, body) => (await fetch(url, { method: 'POST', body: JSON.stringify(body) })).json();

const collect = async (iterator) => {
  const items = [];
  // eslint-disable-next-line no-restricted-syntax -- the way an async iterator is read
  for await (const item of iterator) {
    items.push(item);
  }
  return items;
};

const makeCall = (client, { resource, method, args }, options) => {
  const result = client[toCamelCase(resource)][toCamelCase(method)](...args.map((arg) => (arg === null ? undefined : arg)), toOptions(options));
  return result[Symbol.asyncIterator] ? collect(result) : result;
};

const assertError = (error, expected) => {
  if (expected.kind === 'connection') {
    assert.ok(error instanceof sdk.ConnectionError, `${error.name}: ${error.message}`);
    return;
  }
  // The SDK refused the call itself: its plain error, not one about an answer or the lack of one
  if (expected.kind === 'usage') {
    assert.equal(error.constructor, sdk.PlatmiaError, `${error.name}: ${error.message}`);
    return;
  }
  if (expected.kind === 'signature') {
    assert.ok(error instanceof sdk.SignatureVerificationError, `${error.name}: ${error.message}`);
    return;
  }
  if (expected.kind === 'wait_timeout') {
    assert.ok(error instanceof sdk.WaitTimeoutError, `${error.name}: ${error.message}`);
    assert.equal(error.payment.status, expected.payment_status);
    return;
  }
  assert.equal(expected.kind, 'response');
  assert.ok(error instanceof sdk.ResponseError, `${error.name}: ${error.message}`);
  if (expected.type) {
    assert.ok(error instanceof sdk[toPascalCase(expected.type)], `${error.name} is not the class of ${expected.type}`);
  }
  assert.deepEqual(
    {
      status: error.status, type: error.type, code: error.code, messages: error.messages, request_id: error.requestId,
    },
    {
      status: expected.status, type: expected.type, code: expected.code, messages: expected.messages, request_id: expected.request_id,
    },
  );
};

// The code of a docs sample, with `platmia` as the client it names
const AsyncFunction = (async () => {}).constructor;
const runSample = (client, operation) => new AsyncFunction('platmia', samples.operations[operation].node)(client);

/**
 * Cases
 */
test('conformance', async (t) => {
  const server = await conformance.start();
  t.after(() => server.close());
  const { api_key: apiKey, cases } = await (await fetch(`${server.url}/__cases`)).json();
  const client = new sdk.Platmia(apiKey, { baseUrl: server.url });

  await cases.reduce((previous, testCase) => previous.then(() => t.test(testCase.name, async () => {
    await post(`${server.url}/__start`, { id: testCase.id });

    const { expect } = testCase;
    if (expect.error) {
      await assert.rejects(async () => makeCall(client, testCase.call, testCase.call.options), (error) => {
        assertError(error, expect.error);
        return true;
      });
    } else {
      assert.deepEqual(await makeCall(client, testCase.call, testCase.call.options), expect.result);
    }

    const { ok, failures } = await post(`${server.url}/__verify`, {});
    assert.ok(ok, failures.join('\n'));

    if (testCase.sample) {
      await post(`${server.url}/__start`, { id: testCase.id });
      await runSample(client, testCase.sample);
      const sample = await post(`${server.url}/__verify`, {});
      assert.ok(sample.ok, `the docs sample of ${testCase.sample}:\n${sample.failures.join('\n')}`);
    }
  })), Promise.resolve());
});
