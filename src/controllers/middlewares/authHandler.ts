// Dependencies
const jwt = require("jsonwebtoken");

// Requirements
import {logErrorAndSendToErrHandler} from "../../utils/responseHandlers";
import config from "../../config/config";
import * as ei from "./../../typescript_helpers/interfaces/express";
import {JwtTokenResposne} from "../../typescript_helpers/interfaces/validations";
import statusCode from "./../../utils/statusCode";
import redisKeys from '../../utils/redisKeys';
import RedisService from '../../services/redisService';

class AuthHandler {
    async verifyToken(req: ei.Request, res: ei.Response, next: ei.NextFunction) {

        const re = /(\S+)\s+(\S+)/;

        const AUTH_HEADER = "authorization";
        const BEARER_AUTH_SCHEME = "bearer";

        function parseAuthHeader(hdrValue) {
            if (typeof hdrValue !== "string") {
                return null;
            }
            const matches = hdrValue.match(re);
            return matches && { scheme: matches[1], value: matches[2] };
        }

        const fromAuthHeaderWithScheme = function (authScheme) {
            const authSchemeLower = authScheme.toLowerCase();
            return function (request) {
                let token = null;
                if (request.headers[AUTH_HEADER]) {
                    const authParams = parseAuthHeader(request.headers[AUTH_HEADER]);
                    if (authParams && authSchemeLower === authParams.scheme.toLowerCase()) {
                        token = authParams.value;
                    }
                }
                return token;
            };
        };

        const fromAuthHeaderAsBearerToken = function () {
            return fromAuthHeaderWithScheme(BEARER_AUTH_SCHEME);
        };

        const jwtFromRequest = fromAuthHeaderAsBearerToken();
        const token = jwtFromRequest(req);
        if (token == null) {
            return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl);
        }

        const isExpired = await RedisService.getKey(redisKeys.expiredJWT(token));
        if(token && !isExpired) {
            // Extract data
            jwt.verify(token, config.auth_secret_key, async (err: any, authData: JwtTokenResposne) => {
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
        if(req.headers['authorization'] && req.headers['authorization'].split(" ").length === 2) {
            req.token = req.headers['authorization'].split(" ")[1];
            // Extract data
            jwt.verify(req.token, config.auth_secret_key, async (err: any, authData: JwtTokenResposne) => {
                if(err) {
                    return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl, err);
                }
				req.decoded = authData;
                RedisService.setKey(redisKeys.expiredJWT(req.token), authData.id, config.jwtExpiry)
                return next();
            });
        } else {
            return logErrorAndSendToErrHandler(req, statusCode.TOKEN_AUTHENTICATION_FAILED.code, statusCode.TOKEN_AUTHENTICATION_FAILED.message, res, "verifytoken", req.originalUrl);
        }
    }
}

export default new AuthHandler();
