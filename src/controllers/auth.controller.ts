import * as ei from "../typescript_helpers/interfaces/express";

// Interfaces
import {OnboardingInterface, UserInterface} from "../typescript_helpers/interfaces/userInterfaces";
import {errHandler, logErrorAndSendToErrHandler, successHandler} from "../utils/responseHandlers";
import { generateOtp, handleStringParam } from "../utils/helper";

import authService from '../services/auth.service';
import profileService from '../services/profile/profile.service';
import referralService from "../services/referral.service";
import statusCode from "../utils/statusCode";

class AuthController {
    async login(req: ei.Request, res: ei.Response): Promise<void> {
        try {

            let ip: string[] = req.ips;

            let mobileNo: string = handleStringParam(req.body.mobile_no);
            let type:string = 'paid';

            if(req.headers.platform === "playstore") {
                type = "free";
            }
            const user: UserInterface = await authService.login(mobileNo,type, req.header("deviceId"));
            let otpCount = await authService.getUserOTPCountToday(user.id);
            console.log(otpCount);
            if(otpCount >= 10) {
                return logErrorAndSendToErrHandler(req, statusCode.OTP_LIMIT_EXCEEDED.code, statusCode.OTP_LIMIT_EXCEEDED.message, res, "login", req.originalUrl);
            }

            if(ip.length > 0 ) {
                let ipOTpCount = await authService.getUserOTPIPCountToday(ip[0]);
                if(ipOTpCount >= 10) {
                    return logErrorAndSendToErrHandler(req, statusCode.OTP_LIMIT_EXCEEDED.code, statusCode.OTP_LIMIT_EXCEEDED.message, res, "login", req.originalUrl);
                }
            }


            let deviceOTPCount = await authService.getUserOTPDeviceCountToday(req.header("deviceId"));
            if(deviceOTPCount >= 10) {
                return logErrorAndSendToErrHandler(req, statusCode.OTP_LIMIT_EXCEEDED.code, statusCode.OTP_LIMIT_EXCEEDED.message, res, "login", req.originalUrl);
            }

            await authService.storeUserOtp(user.id, generateOtp(), mobileNo,ip,req.header("deviceId"));
            successHandler(statusCode.OTP_SENT.message, {id: user.id}, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "login", req.originalUrl, err);
        }
    }

    async loginVerify(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let id: string = handleStringParam(req.body.id);
            let otp: string = handleStringParam(req.body.otp);
            // let referralKey: string = handleStringParam(req.body.referralKey);
            const isOTPValid: boolean = await authService.verifyUserOtp(id, otp);
            if(isOTPValid) {
				await authService.invalidateJWTIfUserIsLoggedIn(id);
                const user = await profileService.getUserById(id);
				await authService.insertLoginTime(user.id);
                const authToken = await authService.generateAuthToken(id);
                // if(referralKey) {
                //     //validate and add referral entry asynchronously
                //     referralService.addReferralJoin(user.id, referralKey);
                // }
                const response = {
                    id: user.id,
                    show_onboarding: user.show_onboarding,
                    authToken
                }
                successHandler(statusCode.SUCCESS.message, response, req, res);
            } else {
                errHandler(statusCode.INVALID_OTP.code,statusCode.INVALID_OTP.message, req, res);
            }
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "loginVerify", req.originalUrl, err);
        }
    }

    async trueCallerVerify(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let mobileNo: string = handleStringParam(req.body.mobile_no);
            let type:string = 'paid';

            if(mobileNo.indexOf("+91") > -1) {
                mobileNo = mobileNo.slice(3)
            }

            if(req.headers.platform === "playstore") {
                type = "free";
            }

            const user: UserInterface = await authService.login(mobileNo,type, req.header("deviceId"));

            let id: string = user.id;
            // let referralKey: string = handleStringParam(req.body.referralKey);
            const isTrueCallerValid: boolean =true;
            if(isTrueCallerValid) {
                await authService.invalidateJWTIfUserIsLoggedIn(id);
                const user = await profileService.getUserById(id);
                await authService.insertLoginTime(user.id);
                const authToken = await authService.generateAuthToken(id);
                // if(referralKey) {
                //     //validate and add referral entry asynchronously
                //     referralService.addReferralJoin(user.id, referralKey);
                // }
                const response = {
                    id: user.id,
                    show_onboarding: user.show_onboarding,
                    authToken
                }
                successHandler(statusCode.SUCCESS.message, response, req, res);
            } else {
                errHandler(statusCode.INVALID_OTP.code,statusCode.INVALID_OTP.message, req, res);
            }
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "loginVerify", req.originalUrl, err);
        }
    }

    async getOnboardingData(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            const data = await authService.getStates();


            successHandler(statusCode.SUCCESS.message, {states: data}, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getOnboardingData", req.originalUrl, err);
        }
    }

    async updateOnboardingData(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            let name: string = handleStringParam(req.body.name);
            let stateId: string = handleStringParam(req.body.state_id);
            let deviceToken: string = handleStringParam(req.body.device_token);
            let referralKey: string = handleStringParam(req.body.referralKey);
            let dob: string = handleStringParam(req.body.dob);
            if(!stateId) {
                return logErrorAndSendToErrHandler(req, statusCode.STATE_MANDATORY.code, statusCode.STATE_MANDATORY.message, res, "updateOnboardingData", req.originalUrl, null);
            }

            if(!dob) {
                return logErrorAndSendToErrHandler(req, statusCode.DOB_MANDATORY.code, statusCode.DOB_MANDATORY.message, res, "updateOnboardingData", req.originalUrl, null);
            }

            const onBoardingData: OnboardingInterface = {
				show_onboarding: false
            }

            if(name) {
                onBoardingData.name = name
            }

			if(stateId) {
                onBoardingData.state_id = stateId
            }

            if(dob) {
                onBoardingData.dob = new Date(dob)
            }
			if(deviceToken) {
                onBoardingData.device_token = deviceToken
            }
            await authService.updateOnboardingData(req.decoded.id, onBoardingData);

            //create user wallet
            await authService.createUserWallet(req,referralKey);
            if(referralKey) {
                //validate and add referral entry asynchronously
                await referralService.addReferralJoin(req.decoded.id, referralKey);
            }
            successHandler(statusCode.SUCCESS.message, {}, req, res);
        }
        catch(err) {
            const onBoardingData: OnboardingInterface = {
                show_onboarding: true
            };

            await authService.updateOnboardingData(req.decoded.id, onBoardingData);
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "updateOnboardingData", req.originalUrl, err);
        }
    }


	async openedAt(req: ei.Request, res: ei.Response): Promise<void> {
		try {
			await authService.insertUpdateTime(req.decoded.id);
			successHandler(statusCode.SUCCESS.message, {}, req, res);
		} catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "openedAt", req.originalUrl, err);
        }
	}

	async optInForInvitation(req: ei.Request, res: ei.Response): Promise<void> {
		try {
			let mobileNumber: string = handleStringParam(req.body.mobileNumber);
			if(!mobileNumber) {
                return logErrorAndSendToErrHandler(req, statusCode.INVALID_PARAMETERS.code, statusCode.INVALID_PARAMETERS.message, res, "updateOnboardingData", req.originalUrl, null);
            }
			await authService.insertInvitation(mobileNumber);
			successHandler(statusCode.SUCCESS.message, {}, req, res);
		} catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "openedAt", req.originalUrl, err);
        }
	}
}

export default new AuthController();
