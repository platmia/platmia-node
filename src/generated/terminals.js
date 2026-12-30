// Generated from the description of the Platmia API. Do not edit: a change made here is lost
// the next time the file is written.
/* eslint-disable max-len, max-classes-per-file -- descriptions are prose, and the errors of the API share a file */
const Resource = require('../resource');

// Los equipos donde tus clientes pagan.
class Terminals extends Resource {
  // Listar terminales
  list(params, options) {
    return this.request({
      method: 'GET',
      path: '/v1/terminals',
      query: params,
    }, options);
  }

  // Listar terminales, una página tras otra
  iterate(params, options) {
    return this.paginate(params, (page) => this.list(page, options));
  }

  // Crear un terminal
  create(body, options) {
    return this.request({
      method: 'POST',
      path: '/v1/terminals',
      body,
    }, options);
  }

  // Obtener un terminal
  get(id, params, options) {
    return this.request({
      method: 'GET',
      path: this.path('/v1/terminals/{id}', id),
      query: params,
    }, options);
  }

  // Actualizar un terminal
  update(id, body, options) {
    return this.request({
      method: 'PUT',
      path: this.path('/v1/terminals/{id}', id),
      body,
    }, options);
  }

  // Eliminar un terminal
  delete(id, options) {
    return this.request({
      method: 'DELETE',
      path: this.path('/v1/terminals/{id}', id),
    }, options);
  }

  // Vincular un terminal Bci Pagos
  pair(id, body, options) {
    return this.request({
      method: 'POST',
      path: this.path('/v1/terminals/{id}/pairing', id),
      body,
    }, options);
  }
}

module.exports = Terminals;
