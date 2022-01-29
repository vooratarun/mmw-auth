// Dependencies
const jwt = require("jsonwebtoken");

// Requirements
import {logErrorAndSendToErrHandler} from "../../utils/responseHandlers";
import config from "../../config/config";
import * as ei from "./../../typescript_helpers/interfaces/express";
import {JwtTokenResposne} from "./../../typescript_helpers/interfaces/validations";
import statusCode from "./../../utils/statusCode";
import redisKeys from '../../utils/redisKeys';
import RedisService from '../../services/redisService';

class AuthController {
    async verifyToken(req: ei.Request, res: ei.Response, next: ei.NextFunction) {
        const isExpired = await RedisService.getKey(redisKeys.expiredJWT(req.headers['authorization']))
        // Check if bearer is undefined
        if(req.headers['authorization'] && !isExpired) {
            req.token = req.headers['authorization'];
            // Extract data
            jwt.verify(req.token, config.auth_secret_key, async (err: any, authData: JwtTokenResposne) => {
                if(err) {
                    return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl, err);
                }
                req.decoded = authData;
        
                return next();
                });
        } else {
            return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl);
        }
    }

    verifyTokenIfExists(req: ei.Request, res: ei.Response, next: ei.NextFunction) {
        // Check if bearer is undefined
        if(req.headers['authorization']) {
            req.token = req.headers['authorization'];
            // Extract data
            jwt.verify(req.token, config.auth_secret_key, async (err: any, authData: JwtTokenResposne) => {
                if(err) {
                return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl, err);
                }
                req.decoded = authData;
        
                return next();
                });
        } else {
            return next();
        }
    }

    invalidateToken(req: ei.Request, res: ei.Response, next: ei.NextFunction) {
        if(req.headers['authorization']) {
            req.token = req.headers['authorization'];
            // Extract data
            jwt.verify(req.token, config.auth_secret_key, async (err: any, authData: JwtTokenResposne) => {
                if(err) {
                    return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl, err);
                }
                
                RedisService.setKey(redisKeys.expiredJWT(req.token), authData.id)
                return next();
                });
        } else {
            return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl);
        }
    }
}

export default new AuthController();