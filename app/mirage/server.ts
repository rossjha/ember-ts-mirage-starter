// import { createServer, Model, JSONAPISerializer } from 'miragejs';
// import UserFactory from './factories/user'; // <--- Import your new factory

// // ... imports for types ...

// // 1. Define Registry
// type AppRegistry = Registry<
//   {
//     user: ModelDefinition<typeof Model>;
//   },
//   {
//     user: typeof UserFactory; // <--- Register the type here
//   }
// >;

// export function makeServer({ environment = 'development' } = {}) {
//   return createServer({
//     environment,

//     serializers: {
//       user: JSONAPISerializer.extend({
//         typeKeyForModel() {
//           return 'user';
//         },
//       }),
//     },

//     models: {
//       user: Model,
//     },

//     factories: {
//       user: UserFactory, // <--- Register the actual factory here
//     },

//     seeds(server) {
//       // Now you can create users easily
//       server.createList('user', 5);
//       server.create('user', { name: 'Specific Person' });
//       // If using traits:
//       // server.create('user', 'withAdminRole');
//     },

//     routes() {
//       this.namespace = 'api';

//       this.get('/users', (schema) => {
//         return schema.all('user');
//       });
//     },
//   });
// }

import { createServer, Model, JSONAPISerializer } from 'miragejs';
import UserFactory from './factories/user';
import * as userHandlers from './handlers/users'; // <--- Import handlers

export function makeServer({ environment = 'development' } = {}) {
  return createServer({
    environment,

    serializers: {
      user: JSONAPISerializer.extend({
        typeKeyForModel() {
          return 'user';
        },
      }),
    },

    models: {
      user: Model,
    },

    factories: {
      user: UserFactory,
    },

    seeds(server) {
      server.createList('user', 5);
    },

    routes() {
      this.namespace = 'api';

      // Use the imported handlers
      this.get('/users', userHandlers.getAll);
      this.post('/users', userHandlers.create);
    },
  });
}
