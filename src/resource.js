/**
 * What every resource of the API shares. The generated classes (`generated/`) extend it.
 */
/* eslint-disable class-methods-use-this -- `path` and `paginate` are what a generated resource calls on itself */

/**
 * Internal
 */
const { PlatmiaError } = require('./errors');

/**
 * Config
 */
// An empty id would turn "/v1/payments/{id}" into the address of the list, and "." or ".." are
// steps of a path: the request would go to another address
const NOT_AN_ID = ['', '.', '..'];

class Resource {
  #client;

  constructor(client) {
    this.#client = client;
  }

  request(operation, options) {
    return this.#client.request(operation, options);
  }

  path(template, id) {
    if (typeof id !== 'string' || NOT_AN_ID.includes(id)) {
      throw new PlatmiaError(`El id del objeto falta o no es uno: ${template}.`);
    }
    return template.replace('{id}', encodeURIComponent(id));
  }

  // Every object of a list, from the newest: asks for the next page when the one before is used up
  async* paginate(params, fetchPage) {
    if (params && params.ending_before !== undefined && params.ending_before !== null) {
      throw new PlatmiaError('`iterate` recorre la lista del más nuevo al más antiguo: indica desde dónde con `starting_after`. Para la página anterior a un objeto, usa `list` con `ending_before`.');
    }
    let page = await fetchPage({ ...params });
    yield* page.data;
    while (page.has_more && page.next_cursor) {
      // eslint-disable-next-line no-await-in-loop -- a page is asked for after the one before it
      page = await fetchPage({ ...params, starting_after: page.next_cursor });
      yield* page.data;
    }
  }
}

module.exports = Resource;
