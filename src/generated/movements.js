// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const Resource = require('../resource');

// Conciliación: cada movimiento de dinero de tu cuenta con lo que tus proveedores informan de él, y sus resúmenes. Se habilita por cuenta; sin ella, estas rutas responden 404.
class Movements extends Resource {
  // Listar movimientos
  list(params, options) {
    return this.request({
      method: 'GET',
      path: '/v1/movements',
      query: params,
    }, options);
  }

  // Listar movimientos, una página tras otra
  iterate(params, options) {
    return this.paginate(params, (page) => this.list(page, options));
  }

  // Resumen de movimientos
  summary(params, options) {
    return this.request({
      method: 'GET',
      path: '/v1/movements/summary',
      query: params,
    }, options);
  }

  // Calendario de liberaciones
  releases(options) {
    return this.request({
      method: 'GET',
      path: '/v1/movements/releases',
    }, options);
  }

  // Saldo en tus proveedores
  balance(options) {
    return this.request({
      method: 'GET',
      path: '/v1/movements/balance',
    }, options);
  }

  // Cierre diario
  dailyClose(params, options) {
    return this.request({
      method: 'GET',
      path: '/v1/movements/daily_close',
      query: params,
    }, options);
  }

  // Obtener un movimiento
  get(id, params, options) {
    return this.request({
      method: 'GET',
      path: this.path('/v1/movements/{id}', id),
      query: params,
    }, options);
  }
}

module.exports = Movements;
