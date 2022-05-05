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

    isDeviceAlreadyreferred(device_token: string) {
        return this.query().count('*').from('referrals').leftOuterJoin('users', function() {
            this.on('referrals.referral_id', 'users.id').orOn('referrals.user_id','users.id');
        }).where('users.device_token',device_token);
    }
}
