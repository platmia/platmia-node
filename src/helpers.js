/**
 * What the client and the wait for a payment share.
 */

/**
 * Config
 */
const TOO_MANY_REQUESTS = 429;

/**
 * Helpers
 */
// A pause. When the caller gives up meanwhile, it ends at once with their reason
const sleep = (milliseconds, signal) => new Promise((resolve, reject) => {
  if (!signal) {
    setTimeout(resolve, milliseconds);
    return;
  }
  if (signal.aborted) {
    reject(signal.reason);
    return;
  }
  let onAbort;
  const timer = setTimeout(() => {
    signal.removeEventListener('abort', onAbort);
    resolve();
  }, milliseconds);
  onAbort = () => {
    clearTimeout(timer);
    reject(signal.reason);
  };
  signal.addEventListener('abort', onAbort, { once: true });
});

module.exports = { TOO_MANY_REQUESTS, sleep };
