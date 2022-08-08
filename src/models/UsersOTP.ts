import Database from '../database';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class UsersOTP extends bookshelf.Model<UsersOTP> {
    get tableName() { return 'users_otp'; }
}
