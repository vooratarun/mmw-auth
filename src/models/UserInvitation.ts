import Database from '../database';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class UsersInvitation extends bookshelf.Model<UsersInvitation> {
    get tableName() { return 'users_invitation'; }
    get hasTimestamps() { return false; }
}
