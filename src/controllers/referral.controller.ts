import * as ei from "../typescript_helpers/interfaces/express";

// Requirements
import {logErrorAndSendToErrHandler, successHandler} from "../utils/responseHandlers";

// Interfaces
import {UserInterface} from "../typescript_helpers/interfaces/userInterfaces";
import { handleStringParam } from "../utils/helper";
import profileService from "../services/profile/profile.service";
import referralService from "../services/referral.service";
import statusCode from "../utils/statusCode";

class ReferralController {

	async getReferralDetails(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let id: string = req.decoded.id;
            let data = await referralService.getReferralDetails(id);
            successHandler(statusCode.SUCCESS.message, data, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getReferralDetails", req.originalUrl, err);
        }
	}

    async addReferralLogin(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let mobile: string = req.body.mobile_no;
            let referralKey: string = req.params.referralKey;
            let result = await referralService.addReferralJoin(mobile, referralKey);
            successHandler(statusCode.SUCCESS.message, result, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "addReferralLogin", req.originalUrl, err);
        }
    }

    async despositHandler(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let status = await referralService.depositHandler(req.decoded.id, req.body.amount);
            successHandler(statusCode.SUCCESS.message, status, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "addReferralLogin", req.originalUrl, err);
        }
    }
}

export default new ReferralController();
