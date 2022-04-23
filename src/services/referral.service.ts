"use strict";

import RedisService from "./redisService";
import Referral from "../models/Referral";
// Interfaces
import {ReferralInterface} from "../typescript_helpers/interfaces/referralInterface";
import User from "../models/User";
import { UserInterface } from "../typescript_helpers/interfaces/userInterfaces";
import authService from "./auth.service";
import config from "../config/config";
import profileService from "./profile/profile.service";
import redisKeys from "../utils/redisKeys";

class ReferralService {
    async getReferralDetails(userId: string): Promise<any> {
        try {
            // Get from redis first
            let referralDetailsFromRedis: any = await RedisService.getKey(redisKeys.userReferral(userId));
            if(referralDetailsFromRedis) {
                referralDetailsFromRedis = JSON.parse(referralDetailsFromRedis);
                return referralDetailsFromRedis;
            }
            //If not present in redis get it from database then store in redis and sent it back to the user
            let referrals = await this.getMyReferrals(userId);
            let user = await profileService.getUserById(userId);

            let referralDetails = { referralKey: user.referral_key,  referrals };

            RedisService.setKey(redisKeys.userReferral(userId), JSON.stringify(referralDetails));
            return referralDetails;           
        }
        catch(err) {
            console.log(err);
            throw err;
        }
    }

    async getMyReferrals(userId: string): Promise<any> {
        try {
            let userReferral = await new Referral().where({referral_id : userId}).fetchAll();
            let referrals: ReferralInterface[] = userReferral.toJSON();
            return referrals;
        } catch(err) {
            console.log(err);
            return [];
        }
    }

    async isAlreadyReferred(userId: string): Promise<any> {
        try {
            let userReferral = await new Referral().where({user_id : userId}).fetch();
            return true;
        } catch(err) {
            return false;
        }
    }

    async getReferralEntryByUserId(userId: string): Promise<any> {
        try {
            let userReferral = await new Referral().where({user_id : userId}).fetch();
            let referral: ReferralInterface = userReferral.toJSON();
            return referral;
        } catch(err) {
            return null;
        }
    }

    async generateReferralKey(): Promise<any> {
        let maxRetryTimes = 20;
        try{
            while(maxRetryTimes > 0) {
                let key = Array(config.referralKeyLength).fill(0).map(x => Math.random().toString(36).charAt(2)).join('');
                const user = await authService.getUserByReferralKey(key);
                if(user == null) {
                    return key;
                }
                maxRetryTimes--;
            }
        } catch(err) {
            throw err;
        }
    }

    // async appInstallHandler(userId: string, status: string, credits: number): Promise<any> {
    //     try {
    //         //TODO get userId from login
    //         let referralEntry = await new Referral().where({user_id : userId}).fetch();
    //         let referral: ReferralInterface = referralEntry.toJSON();
    //         referral.user_status = status;
            
    //     } catch(err) {
    //         throw err;
    //     }
    // }

    async addReferralJoin(mobile: string, referralKey: string) {
        try {
            let referralUser = await authService.getUserByReferralKey(referralKey);
            let userJson = await authService.getUserByMobile(mobile);
            if(userJson.id === referralUser.id || userJson == null || await this.isAlreadyReferred(userJson.id)) {
                return false;
            }
            let referralEntry: any = {
                user_id: userJson.id,
                referral_id: referralUser.id,
                user_status: 'INSTALLED',
                user_credits: 0,
                referral_credits: 0
            };
            RedisService.deleteKey(redisKeys.userReferral(referralUser.id));
            const referralJson: ReferralInterface = JSON.parse(JSON.stringify(referralEntry));
            let referral = await new Referral(referralJson).save();
            return true;
        } catch(err) {
            throw err;
        }
    }

    async depositHandler(userId: string, amount: number) {
        try {
            let referral = await this.getReferralEntryByUserId(userId);
            if(referral == null) {
                return;
            }
            if(amount && amount >= config.minDepositForReferral && referral.user_status == 'INSTALLED') {
                const creditSum = await new Referral().where({referral_id : referral.referral_id}).sumReferralCredits();
                let sum = creditSum[0].sum;
                if(sum < config.maxCreditsAlllowed) {
                    await new Referral().where({id: referral.id}).save({
                        user_credits: config.referredUserBonus, 
                        referral_credits: config.referralBonus,
                        user_status: 'DEPOSITED'
                    },{patch: true});
                    //TODO : 2 API calls
                    RedisService.deleteKey(redisKeys.userReferral(referral.referral_id));
                }
            }
            return true;
        } catch(err) {
            console.log(err);
        }
        return false;
    }

    async isValidReferralKey(referralKey: string) {
        try {
            const user = await authService.getUserByReferralKey(referralKey);
            if(user != null) {
                return true;
            }
        } catch(err) {
            console.log(err);
        }
        return false;
    }
}

export default new ReferralService();