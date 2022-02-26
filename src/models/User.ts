import Database from '../database';
import State from './State';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class User extends bookshelf.Model<User> {
    get tableName() { return 'users'; }
    get hasTimestamps() { return true; }

    state_id() {
        return this.belongsTo(State)
    }
}
