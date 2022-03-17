import Database from '../database';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class UsersTokens extends bookshelf.Model<UsersTokens> {
    get tableName() { return 'users_tokens'; }
}
