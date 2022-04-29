import * as ei from "../typescript_helpers/interfaces/express";

import {logErrorAndSendToErrHandler, successHandler} from "../utils/responseHandlers";

import { handleStringParam } from "../utils/helper";
import referralService from "../services/referral.service";
import statusCode from "../utils/statusCode";

class ReferralController {

    async getReferralConstants(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let data = referralService.getReferralConstants();
            successHandler(statusCode.SUCCESS.message, data, req, res);
        } catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "addReferralLogin", req.originalUrl, err);
        }
    }

	async getReferralDetails(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let id: string = req.decoded.id;
            let data = await referralService.getReferralDetails(id);
            successHandler(statusCode.SUCCESS.message, data, req, res);
        } catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getReferralDetails", req.originalUrl, err);
        }
	}

    // async addReferralLogin(req: ei.Request, res: ei.Response): Promise<void> {
    //     try {
    //         let mobile: string = req.body.mobile_no;
    //         let referralKey: string = req.params.referralKey;
    //         let result = await referralService.addReferralJoin(mobile, referralKey);
    //         successHandler(statusCode.SUCCESS.message, result, req, res);
    //     }
    //     catch(err) {
    //         return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "addReferralLogin", req.originalUrl, err);
    //     }
    // }

    async despositHandler(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let status = await referralService.depositHandler(req.decoded.id, req.body.amount);
            successHandler(statusCode.SUCCESS.message, status, req, res);
        } catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "addReferralLogin", req.originalUrl, err);
        }
    }

    async getTotalReferralAmount(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let amount = await referralService.getTotalReferralAmount(req.decoded.id);
            successHandler(statusCode.SUCCESS.message, amount, req, res);
        } catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "addReferralLogin", req.originalUrl, err);
        }
    }

    async verifyReferralKey(req: ei.Request, res: ei.Response): Promise<void> {
		try {
            let referralKey: string = handleStringParam(req.body.referralKey);
			await referralService.verifyReferralKey(req.decoded.id, referralKey);
			successHandler(statusCode.SUCCESS.message, true, req, res);
		} catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, err.message, res, "verifyReferralKey", req.originalUrl, err);
        }
	}
}

export default new ReferralController();
