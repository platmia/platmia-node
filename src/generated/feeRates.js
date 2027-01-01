// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const Resource = require('../resource');

// Conciliación: las tarifas que acordaste con tus proveedores, contra las que se compara la comisión de cada cobro. Se habilita por cuenta; sin ella, estas rutas responden 404.
class FeeRates extends Resource {
  // Listar tarifas
  list(params, options) {
    return this.request({
      method: 'GET',
      path: '/v1/fee_rates',
      query: params,
    }, options);
  }

  // Listar tarifas, una página tras otra
  iterate(params, options) {
    return this.paginate(params, (page) => this.list(page, options));
  }

  // Crear una tarifa
  create(body, options) {
    return this.request({
      method: 'POST',
      path: '/v1/fee_rates',
      body,
    }, options);
  }

  // Proponer tarifas
  proposal(options) {
    return this.request({
      method: 'GET',
      path: '/v1/fee_rates/proposal',
    }, options);
  }

  // Obtener una tarifa
  get(id, params, options) {
    return this.request({
      method: 'GET',
      path: this.path('/v1/fee_rates/{id}', id),
      query: params,
    }, options);
  }

  // Actualizar una tarifa
  update(id, body, options) {
    return this.request({
      method: 'PUT',
      path: this.path('/v1/fee_rates/{id}', id),
      body,
    }, options);
  }

  // Eliminar una tarifa
  delete(id, options) {
    return this.request({
      method: 'DELETE',
      path: this.path('/v1/fee_rates/{id}', id),
    }, options);
  }
}

module.exports = FeeRates;
