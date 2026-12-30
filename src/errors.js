/**
 * The errors the SDK throws. The ones the API answers (`ResponseError` and its classes, one per
 * `type`, in `generated/errors.js`) carry what the API said; the rest are the SDK's own.
 */
/* eslint-disable max-classes-per-file -- the errors of the SDK are read together */

/**
 * Errors
 */
class PlatmiaError extends Error {
  constructor(message, options) {
    super(message, options);
    this.name = new.target.name;
  }
}

// The API answered with an error
class ResponseError extends PlatmiaError {
  constructor(message, {
    status, type, code, messages, requestId, body,
  }) {
    super(message);
    this.status = status;
    this.type = type;
    this.code = code;
    this.messages = messages;
    this.requestId = requestId;
    this.body = body;
  }
}

// The API could not be reached, or did not answer in time: nobody knows whether the request arrived
class ConnectionError extends PlatmiaError {}

// A webhook that does not carry Platmia's signature
class SignatureVerificationError extends PlatmiaError {}

// The wait for the result of a payment ended without it. `payment` is the payment as last seen
class WaitTimeoutError extends PlatmiaError {
  constructor(message, payment, options) {
    super(message, options);
    this.payment = payment;
  }
}

module.exports = {
  ConnectionError,
  PlatmiaError,
  ResponseError,
  SignatureVerificationError,
  WaitTimeoutError,
};
