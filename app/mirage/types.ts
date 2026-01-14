import type { Schema as MirageSchema } from 'miragejs/server';
import type { Model } from 'miragejs';

// We define a helper type locally since we can't import it from -types
type Registry<Models, Factories> = {
  models: Models;
  factories: Factories;
};

// Import your actual classes
import UserModel from '../models/user';
import UserFactory from './factories/user';

// Define the shape of your database
type AppRegistry = Registry<
  {
    // We use 'any' or Model here because passing the exact class
    // can be tricky without the deep Mirage types
    user: Model;
  },
  {
    user: typeof UserFactory;
  }
>;

// Export the Schema to be used in handlers
export type AppSchema = MirageSchema<AppRegistry>;
