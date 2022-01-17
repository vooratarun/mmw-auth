import Database from '../database';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class User extends bookshelf.Model<User> {
    get tableName() { return 'user'; }
    get hasTimestamps() { return true; }
}
