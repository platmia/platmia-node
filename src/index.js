/**
 * The SDK of the Platmia API for Node.js.
 *
 *   const { Platmia } = require('@platmia/sdk');
 *   const platmia = new Platmia(process.env.PLATMIA_API_KEY);
 */
const Platmia = require('./client');
const webhooks = require('./webhooks');

// A literal with its `require`s in it, so `import { Platmia } from '@platmia/sdk'` finds each name too:
// Node reads the names of a CommonJS module from this shape. The errors are spread in, so one
// the API description adds is exported without a change here
/* eslint-disable global-require */
module.exports = {
  Platmia,
  webhooks,
  ...require('./errors'),
  ...require('./generated/errors'),
};
