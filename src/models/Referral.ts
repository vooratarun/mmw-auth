import Database from '../database';
// import State from './State';

let db = Database.getInstance();
let bookshelf = db.getBookshelf();

export default class Referral extends bookshelf.Model<Referral> {
    get tableName() { return 'referrals'; }
    get hasTimestamps() { return true; }

    // state_id() {
    //     return this.belongsTo(State)
    // }

    sumReferralCredits() {
        return this.query().sum('referral_credits');
    }
}
