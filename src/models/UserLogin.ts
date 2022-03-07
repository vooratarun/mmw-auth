import Database from '../database';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class UserLogin extends bookshelf.Model<UserLogin> {
    get tableName() { return 'user_logins'; }
}
