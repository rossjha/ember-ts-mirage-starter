import { Factory } from 'miragejs';
// If you installed faker: npm install -D @faker-js/faker
import { faker } from '@faker-js/faker';

export default Factory.extend({
  name() {
    return faker.person.fullName();
    // Or plain text if no faker: return `User ${i}`;
  },

  email() {
    return faker.internet.email();
  },

  isAdmin() {
    return false;
  },

  // You can create "traits" for specific variations
  withAdminRole: {
    isAdmin: true,
  },
});
