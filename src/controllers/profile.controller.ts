// Requirements
import {logErrorAndSendToErrHandler, successHandler} from "../utils/responseHandlers";
import * as ei from "../typescript_helpers/interfaces/express";
import statusCode from "../utils/statusCode";
import profileService from "../services/profile/profile.service";
import { handleStringParam } from "../utils/helper";

// Interfaces
import {UserInterface} from "../typescript_helpers/interfaces/userInterfaces";
import RedisService from "../services/redisService";
import redisKeys from "../utils/redisKeys";



class ProfileController {
    async getUserById(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let id: string = req.decoded.id;

            let data: UserInterface = await profileService.getUserById(id) || {};
            successHandler(statusCode.SUCCESS.message, {id: data.id, mobile_no: data.mobile_no, name: data.name}, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getUserById", req.originalUrl, err);
        }
    }

    async logout(req: ei.Request, res: ei.Response): Promise<void> {
        try {
			const id: string = req.decoded.id;
			const authKey = redisKeys.userAuth(id)
			await RedisService.deleteKey(authKey)
            successHandler(statusCode.SUCCESS.message, null, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "logout", req.originalUrl, err);
        }
    }

    async updateDeviceToken(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let deviceToken: string = handleStringParam(req.body.deviceToken);
            if(!deviceToken) {
                return logErrorAndSendToErrHandler(req, statusCode.DEVICE_TOKEN_REQUIRED.code, statusCode.DEVICE_TOKEN_REQUIRED.message, res, "updateDeviceToken", req.originalUrl, null);
            }
            await profileService.updateDeviceToken(req.decoded.id, deviceToken);
            successHandler(statusCode.SUCCESS.message, null, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "updateDeviceToken", req.originalUrl, err);
        }
    }

	async updateNotificationToken(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let token: string = handleStringParam(req.body.token);
			let deviceId: string = handleStringParam(req.body.deviceId);
            if(!token || !deviceId) {
                return logErrorAndSendToErrHandler(req, statusCode.DEVICE_TOKEN_REQUIRED.code, statusCode.DEVICE_TOKEN_REQUIRED.message, res, "updateNotificationToken", req.originalUrl, null);
            }
            await profileService.insertNotificationToken(req.decoded.id, token, deviceId);
            successHandler(statusCode.SUCCESS.message, null, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "updateNotificationToken", req.originalUrl, err);
        }
    }

	async updateProfile(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let name: string = handleStringParam(req.body.name);
            if(!name) {
                return logErrorAndSendToErrHandler(req, statusCode.INVALID_PARAMETERS.code, statusCode.INVALID_PARAMETERS.message, res, "updateProfile", req.originalUrl, null);
            }
            await profileService.updateProfile(req.decoded.id, {name});
            successHandler(statusCode.SUCCESS.message, null, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "updateProfile", req.originalUrl, err);
        }
	}
}

export default new ProfileController();
