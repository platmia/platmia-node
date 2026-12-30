// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const Resource = require('../resource');

// Los pagos que envías a un terminal.
class Payments extends Resource {
  // Listar pagos
  list(params, options) {
    return this.request({
      method: 'GET',
      path: '/v1/payments',
      query: params,
    }, options);
  }

  // Listar pagos, una página tras otra
  iterate(params, options) {
    return this.paginate(params, (page) => this.list(page, options));
  }

  // Crear un pago
  create(body, options) {
    return this.request({
      method: 'POST',
      path: '/v1/payments',
      body,
      idempotent: true,
    }, options);
  }

  // Obtener un pago
  get(id, params, options) {
    return this.request({
      method: 'GET',
      path: this.path('/v1/payments/{id}', id),
      query: params,
    }, options);
  }

  // Actualizar un pago
  update(id, body, options) {
    return this.request({
      method: 'PUT',
      path: this.path('/v1/payments/{id}', id),
      body,
    }, options);
  }

  // Cancelar un pago
  cancel(id, body, options) {
    return this.request({
      method: 'POST',
      path: this.path('/v1/payments/{id}/cancel', id),
      body,
    }, options);
  }
}

module.exports = Payments;
