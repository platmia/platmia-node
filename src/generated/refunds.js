// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const Resource = require('../resource');

// El dinero que devuelves a tus clientes, de un pago completo o de una parte.
class Refunds extends Resource {
  // Listar reembolsos
  list(params, options) {
    return this.request({
      method: 'GET',
      path: '/v1/refunds',
      query: params,
    }, options);
  }

  // Listar reembolsos, una página tras otra
  iterate(params, options) {
    return this.paginate(params, (page) => this.list(page, options));
  }

  // Crear un reembolso
  create(body, options) {
    return this.request({
      method: 'POST',
      path: '/v1/refunds',
      body,
      idempotent: true,
      timeout: 70000,
    }, options);
  }

  // Obtener un reembolso
  get(id, params, options) {
    return this.request({
      method: 'GET',
      path: this.path('/v1/refunds/{id}', id),
      query: params,
    }, options);
  }
}

module.exports = Refunds;
