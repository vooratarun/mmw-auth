import {logErrorAndSendToErrHandler, successHandler} from "../utils/responseHandlers";
import * as ei from "../typescript_helpers/interfaces/express";
import statusCode from "../utils/statusCode";
import {sendMail} from '../modules/mailer';

class ModulesController {
    async sendMail(req: ei.Request, res: ei.Response): Promise<void> {
        try {
            const { from, to, subject,mailBody } = req.body;
            const data =  sendMail(from, to, subject,mailBody);
            successHandler(statusCode.SUCCESS.message, data, req, res);
        }
        catch(err) {
            return logErrorAndSendToErrHandler(req, statusCode.SOMETHING_WENT_WRONG.code, statusCode.SOMETHING_WENT_WRONG.message, res, "sendMail", req.originalUrl, err);
        }
    }
}

export default new ModulesController();