import Route from '@ember/routing/route';
import { service } from '@ember/service';
import type Store from '@ember-data/store';

export default class UsersRoute extends Route {
  // Inject the Ember Data store service
  @service declare store: Store;

  async model() {
    // This makes a GET request to /api/users
    // Mirage intercepts this and returns the fake data from your factory
    return this.store.findAll('user');
  }
}