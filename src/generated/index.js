// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const Terminals = require('./terminals');
const Payments = require('./payments');
const Refunds = require('./refunds');
const Movements = require('./movements');
const FeeRates = require('./feeRates');

// The resources of the API, by the name a client gives them
module.exports = {
  terminals: Terminals,
  payments: Payments,
  refunds: Refunds,
  movements: Movements,
  feeRates: FeeRates,
};
