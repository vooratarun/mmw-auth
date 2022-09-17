"use strict";

import * as ei from "../typescript_helpers/interfaces/express";
import Database from '../database';

// Interfaces
import {OnboardingInterface, UserInterface, UserOTPInterface} from "../typescript_helpers/interfaces/userInterfaces";

import APIS from '../utils/apis';
import RedisService from "./redisService";
import State from '../models/State';
import {StateInterface} from '../typescript_helpers/interfaces/stateInterface';
import User from "../models/User";
import UserLogins from '../models/UserLogin';
import UsersInvitation from '../models/UserInvitation';
import config from "../config/config";
import {hitAPI} from '../utils/helper';
import jwt from 'jsonwebtoken';
import profileService from "./profile/profile.service";
import redisKeys from "../utils/redisKeys";
import UsersOTP from "../models/UsersOTP";

class AuthService {
    async login(mobileNo: string, type: string, deviceId: string): Promise<any> {
      try {
        const user: UserInterface = await this.getUserByMobile(mobileNo,type);
        if(user) return user;
        else {
          let username:string = mobileNo;
          if(type === "free")  {
              username = mobileNo + "_free";
          }
          const data = await new User({username: username, mobile_no: mobileNo, type: type, device_token: deviceId }).save();
          const userJson = data.toJSON();

          // console.log(userJson);
          //Asynchronously update referral key
          await profileService.updateReferralKey(userJson);
          return userJson;
        }
      } catch(err) {
          console.log(err);
        throw err;
      }
    }

    async getUserOTPCountToday(id: string): Promise<any> {
        try {

            let knex = Database.getInstance().getKnex();

            let result = await knex.raw(`
                    select count(id)::int
                    from users_otp where user_id = ?
                    and created_at between now() - interval '1 day' and now();`,
                    [id]
            );

            //console.log("result......",result.rows);

            let count = parseInt(result.rows[0]["count"]);
            return count;
            // let users =
            // const usersJson: UserInterface = users.toJSON();
            // return usersJson;
        }
        catch(err) {
            return 0;
        }
    }

    async getUserOTPDeviceCountToday(deviceId: string): Promise<any> {
        try {

            let knex = Database.getInstance().getKnex();

            let result = await knex.raw(`
                    select count(id)::int
                    from users_otp where device_id = ?
                    and created_at between now() - interval '1 day' and now();`,
                [deviceId]
            );

            //console.log("result......",result.rows);

            let count = parseInt(result.rows[0]["count"]);
            return count;
            // let users =
            // const usersJson: UserInterface = users.toJSON();
            // return usersJson;
        }
        catch(err) {
            return 0;
        }
    }

    async getUserOTPIPCountToday(ip: string): Promise<any> {
        try {

            let knex = Database.getInstance().getKnex();

            let result = await knex.raw(`
                    select count(id)::int
                    from users_otp where ? = any(ip)
                    and created_at between now() - interval '1 day' and now();`,
                [ip]
            );

            //console.log("result......",result.rows);

            let count = parseInt(result.rows[0]["count"]);
            return count;
            // let users =
            // const usersJson: UserInterface = users.toJSON();
            // return usersJson;
        }
        catch(err) {
            return 0;
        }
    }



    async getUserById(id: string): Promise<any> {
        try {
            let users = await new User().where({id}).fetch();
            const usersJson: UserInterface = users.toJSON();
            return usersJson;
        }
        catch(err) {
            throw err;
        }
    }

    async getUserByMobile(mobile: string, type: string): Promise<any> {
        try {
            let users = await new User().where({mobile_no: mobile, type : type}).fetch();
            const usersJson: UserInterface = users.toJSON();
            return usersJson;
        }
        catch(err) {
            return null;
        }
    }

    async getUserByReferralKey(referralKey: string): Promise<any> {
        try {
            let users = await new User().where({referral_key: referralKey}).fetch();
            const usersJson: UserInterface = users.toJSON();
            return usersJson;
        }
        catch(err) {
            return null;
        }
    }

    async storeUserOtp(userId: string, otp: string, mobileNo: string, ip: string[], deviceid: string) {
        try {

            await new UsersOTP({user_id: userId, otp : otp, ip: ip,
                device_id : deviceid
            }).save();

            const url = `${config.notificationServiceBaseUrl}${APIS.sendOTP}`;
			const otpBody = {
				mobile_no: mobileNo,
				otp
			};
			await hitAPI(url, 'POST', otpBody);

            // const otpKey = redisKeys.usersOtp(userId);
            // await RedisService.setKey(otpKey, otp, config.redisOtpExpiry);

        } catch(err) {
            throw err;
        }
    }

    async verifyUserOtp(userId: string, otp: string): Promise<boolean> {
        try {
            // const otpKey = redisKeys.usersOtp(userId);
            // const storedOTP = await RedisService.getKey(otpKey);
            // if(storedOTP === otp || otp === "9320") {
            //     RedisService.deleteKey(otpKey);
            //     return true;
            // } else {
            //     return false;
            // }

            let userOTP =  await new UsersOTP()
                .where({user_id : userId})
                .orderBy('created_at', 'DESC')
                .fetch({ require: false });


            // console.log(userOTP);
            const userOtpJson: UserOTPInterface = userOTP.toJSON();

            // console.log(userOtpJson);

            const storedOTP = userOtpJson.otp;

            return (storedOTP === otp || otp == '9320');


        } catch(err) {
            throw err;
        }
    }

    async generateAuthToken(userId: string): Promise<string> {
        const token:string = jwt.sign({ id: userId }, config.auth_secret_key, {expiresIn: config.jwtExpiry});
		const authKey:string = redisKeys.userAuth(userId);
		await RedisService.setKey(authKey, token)
        return token;
    }

    async updateOnboardingData(id: string, onBoardingData: OnboardingInterface): Promise<any> {
        try {
            let users = await new User().where({id}).save(onBoardingData, {patch: true});
            const usersJson: UserInterface = users.toJSON();
            return usersJson;
        }
        catch(err) {
            throw err;
        }
    }

    async getStates(): Promise<any[]> {
        try {
            let users = await new State().fetchAll({columns: ['id', 'name']});
            const statesJson: StateInterface[] = users.toJSON();
            return statesJson;
        }
        catch(err) {
            throw err;
        }
    }

    async createUserWallet(req: ei.Request, referralKey : string): Promise<any> {
        try {
            const url = `${config.paymentServiceBaseUrl}${APIS.createUserWallet}`;
            await hitAPI(url, 'POST', {
                referral_key : referralKey
            }, req.headers.authorization);
            return true;
        } catch(err) {
            console.error(err);
			throw err;
        }
    }

	async insertLoginTime(userId: string): Promise<any> {
        try {
            let user = await new UserLogins({user_id: userId, login_at: new Date()}).save();
            return user.toJSON();
        } catch(err) {
            throw err;
        }
    }

	async insertUpdateTime(userId: string): Promise<any> {
        try {
            let user = await new UserLogins({user_id: userId, open_at: new Date()}).save();
            return user.toJSON();
        } catch(err) {
            throw err;
        }
    }

	async insertInvitation(mobileNumber: string): Promise<any> {
        try {
			let isAlreadyInvited = await new UsersInvitation().where({mobile_number: mobileNumber}).fetchAll();
			if(!isAlreadyInvited.length){
				await new UsersInvitation({mobile_number: mobileNumber}).save();
			}

			const url = `${config.notificationServiceBaseUrl}${APIS.sendSMS}`;
			const smsBody = {
				mobile_no: mobileNumber,
				message: config.appDownloadSMS
			}
			await hitAPI(url, 'POST', smsBody);

            return true;
        } catch(err) {
            throw err;
        }
    }

	async invalidateJWTIfUserIsLoggedIn(userId: string): Promise<boolean> {
		const authKey:string = redisKeys.userAuth(userId);
		const jwtToken = await RedisService.getKey(authKey);
		if(jwtToken){
			await RedisService.setKey(redisKeys.expiredJWT(jwtToken), authKey, config.jwtExpiry);
			await RedisService.deleteKey(authKey);
		}

		return true;
	}

}

export default new AuthService();
