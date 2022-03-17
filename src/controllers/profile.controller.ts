// Requirements
import {logErrorAndSendToErrHandler, successHandler} from "../utils/responseHandlers";
import * as ei from "../typescript_helpers/interfaces/express";
import statusCode from "../utils/statusCode";
import profileService from "../services/profile/profile.service";
import { handleStringParam } from "../utils/helper";

// Interfaces
import {UserInterface} from "../typescript_helpers/interfaces/userInterfaces";



class ProfileController {
    async getUserById(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let id: string = req.decoded.id;

            let data: UserInterface = await profileService.getUserById(id) || {};
            successHandler(statusCode.SUCCESS.message, {id: data.id, mobile_no: data.mobile_no}, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getUserById", req.originalUrl, err);
        }
    }

    async logout(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            successHandler(statusCode.SUCCESS.message, null, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getUserById", req.originalUrl, err);
        }
    }

    async updateDeviceToken(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let deviceToken: string = handleStringParam(req.body.deviceToken);
            if(!deviceToken) {
                return logErrorAndSendToErrHandler(req, statusCode.DEVICE_TOKEN_REQUIRED.code, statusCode.DEVICE_TOKEN_REQUIRED.message, res, "getUserById", req.originalUrl, null);
            }
            await profileService.updateDeviceToken(req.decoded.id, deviceToken);
            successHandler(statusCode.SUCCESS.message, null, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getUserById", req.originalUrl, err);
        }
    }

	async updateNotificationToken(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let token: string = handleStringParam(req.body.token);
			let deviceId: string = handleStringParam(req.body.deviceId);
            if(!token || !deviceId) {
                return logErrorAndSendToErrHandler(req, statusCode.DEVICE_TOKEN_REQUIRED.code, statusCode.DEVICE_TOKEN_REQUIRED.message, res, "getUserById", req.originalUrl, null);
            }
            await profileService.insertNotificationToken(req.decoded.id, token, deviceId);
            successHandler(statusCode.SUCCESS.message, null, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getUserById", req.originalUrl, err);
        }
    }
}

export default new ProfileController();
