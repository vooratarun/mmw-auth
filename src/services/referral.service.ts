"use strict";

import APIS from "../utils/apis";
import RedisService from "./redisService";
import Referral from "../models/Referral";
// Interfaces
import {ReferralInterface} from "../typescript_helpers/interfaces/referralInterface";
import authService from "./auth.service";
import config from "../config/config";
import {hitAPI} from '../utils/helper';
import profileService from "./profile/profile.service";
import redisKeys from "../utils/redisKeys";

class ReferralService {

    getReferralConstants(): any {
        const referralConstants = {
            maxCreditsAllowed: config.maxCreditsAllowed,
            referralBonus: config.referralBonus,
            referredUserBonus: config.referredUserBonus,
            minDepositForReferral: config.minDepositForReferral
        };
        return referralConstants;
    }

    async getReferralDetails(userId: string): Promise<any> {
        try {
            // Get from redis first
            RedisService.deleteKey(redisKeys.userReferral(userId));
            let referralDetailsFromRedis: any = await RedisService.getKey(redisKeys.userReferral(userId));
            if(referralDetailsFromRedis) {
                referralDetailsFromRedis = JSON.parse(referralDetailsFromRedis);
                return referralDetailsFromRedis;
            }
            //If not present in redis get it from database then store in redis and sent it back to the user
            let referrals = await this.getMyReferrals(userId);
            let user = await profileService.getUserById(userId);
            let referralUrl = config.mmwSiteUrl+user.referral_key;
            let bannerUrl = config.bannerUrl;
            let constants = this.getReferralConstants();
            let imageUrl = config.logoUrl;
            let text = config.shareText.replace('{referralKey}', user.referral_key).replace('{referralLink}', referralUrl);
            let shareMessage = { text, imageUrl };
            let steps = [
                {
                    "largeText" : "Share Referral link with friends",
                    "smallText" : "Use the buttons below to invite"
                },
                {
                    "largeText" : "Rs.10 for you and Rs.10 for your friend on signup",
                    "smallText" : "When your friend makes their first deposit(min Rs.25)"
                },
                {
                    "largeText" : "Get upto Rs.1,00,000",
                    "smallText" : "Invite as many as 10,000 friends and even more"
                }

            ]
            let referralDetails = {
                referralKey: user.referral_key,
                referralUrl,
                bannerUrl,
                shareMessage,
                referrals,
                constants,
                steps
            };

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
            let referralList = [];
            referrals.forEach(async (referral: any) => {
                let user  = await profileService.getUserById(referral.user_id);
                let displayName = user.name && user.name != 'Optimus Prime' ? user.name : user.username;
                let data = { status : referral.user_status, name : displayName, credits: referral.referral_credits };
                referralList.push(data);
            });
            return referralList;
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
                let key = Array(config.referralKeyLength).fill(0).map(x => Math.random().toString(36).charAt(2)).join('').toUpperCase();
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

    async verifyReferralKey(userId: string, referralKey: string) {
        let referralUser = await authService.getUserByReferralKey(referralKey);
        await this.validateReferralJoin(referralUser, userId);
    }

    async validateReferralJoin(referralUser: any, userId: string) {
        if(!referralUser) {
            throw Error('INVALID_REFERRAL_KEY');
        }
        if(!userId) {
            throw Error('USER_CANNOT_BE_NULL');
        }
        if(await this.isAlreadyReferred(userId)) {
            throw Error('REFERRAL_ALREADY_ADDED');
        }
        if(userId === referralUser.id) {
            return Error('USER_CANNOT_BE_SAME');
        }
        let currentUser = await authService.getUserById(userId);
        if(referralUser.device_token === currentUser.device_token) {
            throw Error('DEVICE_CANNOT_BE_SAME');
        }
        let result = await new Referral().isDeviceAlreadyreferred(currentUser.device_token);
        let deviceTokenCount: number = result[0].count;
        if(deviceTokenCount > 0) {
            throw Error('DEVICE_ALREADY_REFERRED');
        }
    }

    async addReferralJoin(userId: string, referralKey: string) {
        try {
            let referralUser = await authService.getUserByReferralKey(referralKey);
            await this.validateReferralJoin(referralUser, userId);
            let referralEntry: any = {
                user_id: userId,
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
            console.log(err);
            return false;
        }
    }

    async getTotalReferralAmount(referral_id: string): Promise<any> {
        try {
            const creditSum = await new Referral().where({ referral_id }).sumReferralCredits();
            return creditSum[0].sum ? creditSum[0].sum : 0;
        } catch(err) {
            console.log(err);
            return null;
        }
    }

    async depositHandler(userId: string, amount: number) {
        try {
            let referral = await this.getReferralEntryByUserId(userId);
            if(referral == null) {
                return;
            }
            if(amount && amount >= config.minDepositForReferral && (referral.user_status == 'INSTALLED' || referral.user_status == 'DEPOSIT PENDING')) {
                const referredCount = await new Referral().where({referral_id : referral.referral_id}).count();
                if(referredCount < config.maxReferralCount) {
                    let sum = await this.getTotalReferralAmount(referral.referral_id);
                    if(sum < config.maxCreditsAllowed) {
                        await new Referral().where({id: referral.id}).save({
                            user_credits: 0,
                            referral_credits: config.referralBonus,
                            user_status: 'DEPOSITED'
                        },{patch: true});
                        await this.depositReferralBonus(referral.referral_id);
                        RedisService.deleteKey(redisKeys.userReferral(referral.referral_id));
                    }
                }
            } else if (amount && amount < config.minDepositForReferral && referral.user_status == 'INSTALLED') {
                await new Referral().where({id: referral.id}).save({
                    user_status: 'DEPOSIT PENDING'
                },{patch: true});
            }
            return true;
        } catch(err) {
            console.log(err);
        }
        return false;
    }

    async depositReferralBonus(referralalUserId: string) {
        const url = `${config.paymentServiceBaseUrl}${APIS.referralBonus}`;
        let referralToken = `Bearer ${authService.generateAuthToken(referralalUserId)}`;
        console.log("calling referralalUserId")
        let result = await hitAPI(url, 'POST', { amount : config.referralBonus }, referralToken);
        console.log(result);
        // let userToken = `Bearer ${authService.generateAuthToken(userId)}`;
        // console.log("calling userId")
        // const result2 = await hitAPI(url, 'POST', { amount : config.referredUserBonus }, userToken);
        // console.log(result2);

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
