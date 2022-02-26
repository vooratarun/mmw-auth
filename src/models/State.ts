import Database from '../database';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class State extends bookshelf.Model<State> {
    get tableName() { return 'states'; }
    get hasTimestamps() { return true; }
}
