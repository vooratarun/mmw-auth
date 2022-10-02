"use strict";

import RedisService from "../redisService";
import User from "../../models/User";
// Interfaces
import { UserInterface} from "../../typescript_helpers/interfaces/userInterfaces";
import UsersTokens from '../../models/UsersToken';
import redisKeys from "../../utils/redisKeys";
import referralService from "../referral.service";

class ProfileService {
    async getUsers(): Promise<any[]> {
        try {
            let getUsersFromRedis: any = await RedisService.getKey(redisKeys.users); // Get users from redis first
            //If data is present sent it back to the user
            if(getUsersFromRedis) {
                getUsersFromRedis = JSON.parse(getUsersFromRedis);
                return getUsersFromRedis;
            }
            //If not present in redis get it from database then store in redis and sent it back to the user
            let users = await User.fetchAll();
            const usersJson: UserInterface[] = users.toJSON();
            RedisService.setKey(redisKeys.users, JSON.stringify(users))
            return usersJson;
        }
        catch(err) {
            throw err;
        }
    }

    async insertUser(data: UserInterface): Promise<any> {
        try {
            let user = await new User(data).save();
            let userData = user.toJSON();
            //Update referral key happens asynchronously as to avoid waiting time
            this.updateReferralKey(userData);
            return userData;
        } catch(err) {
            throw err;
        }
    }

    async updateReferralKey(userJson) {
        let referralKey: string = await referralService.generateReferralKey();
        // userJson['referral_key'] = referralKey;
        await this.updateRefKeyDatabase(userJson.id,referralKey);
    }

    async getUserById(id: string): Promise<any> {
        try {
            let users = await new User().where({id}).fetch({withRelated: ['state_id']});
            const usersJson: UserInterface = users.toJSON();
            if(usersJson.state_id) {
                delete usersJson.state_id.createdAt;
                delete usersJson.state_id.updatedAt;
            }
            return usersJson;
        }
        catch(err) {
            throw err;
        }
    }

    async updateDeviceToken(id: string, deviceToken: string): Promise<any> {
        try {
            let users = await new User().where({id}).save({device_token: deviceToken}, {patch: true});
            const usersJson: UserInterface = users.toJSON();
            return usersJson;
        }
        catch(err) {
            throw err;
        }
    }

	async insertNotificationToken(userId: string, token: string, deviceId: string): Promise<any> {
        try {
			let isTokenExists = await new UsersTokens().where({user_id: userId, device_id: deviceId}).fetchAll();
			if(isTokenExists.length) {
				await new UsersTokens().where({user_id: userId, device_id: deviceId}).save({token}, {patch: true});
			} else {
				await new UsersTokens({user_id: userId, token, device_id: deviceId}).save();
			}
            return true;
        } catch(err) {
            throw err;
        }
    }

	async updateProfile(id: string, body: Object): Promise<any> {
        try {
            let users = await new User().where({id}).save(body, {patch: true});
            const usersJson: UserInterface = users.toJSON();
            return usersJson;
        }
        catch(err) {
            console.log("referral key update error  ")
            console.log(err);
            throw err;
        }
    }

    async updateRefKeyDatabase(id: string, referral_key : String): Promise<any> {
        try {
            let users = await new User().where({id}).save({referral_key : referral_key}, {patch: true});
            const usersJson: UserInterface = users.toJSON();
            return usersJson;
        }
        catch(err) {
            console.log(err);
            throw err;
        }
    }

}

export default new ProfileService();
