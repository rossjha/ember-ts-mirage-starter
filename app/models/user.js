import Model, { attr } from '@ember-data/model';

export default class UserModel extends Model {
  @attr('string') declare name: string;
  @attr('string') declare email: string;
  @attr('boolean') declare isAdmin: boolean;
}
