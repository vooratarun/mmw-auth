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

            let id: string = handleStringParam(req.decoded.id);

            let data: UserInterface = await profileService.getUserById(id) || {};
            return successHandler(statusCode.SUCCESS.message, data, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "getUserById", req.originalUrl, err);
        }
    }
}

export default new ProfileController();
