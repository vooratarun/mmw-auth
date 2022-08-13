// "use strict";

import * as ei from "./typescript_helpers/interfaces/express";

import {LoggerStream} from './config/winston';
// Requiremets
import config from "./config/config";
import cors from 'cors';
// Dependencies
import express from 'express';
import helmet from 'helmet';
import {logExceptions} from "./utils/logger";
import morgan from 'morgan';
import referralController from './controllers/referral.controller';
import referralService from "./services/referral.service";
// Routes
import v1 from "./routes/v1/index";

require('dotenv').config();



const app = express();
const path = require('path');

console.log(process.env.NODE_ENV);

// Middlewares
app.use(morgan("combined", { stream: new LoggerStream() })); // Morgan is used for logging the API Requests
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(helmet()); //Helmet helps you secure your Express apps by setting various HTTP headers(contentSecurityPolicy,xssFilter,referrerPolicy etc).
app.set('trust proxy', true);

process.on("uncaughtException", e => {
    logExceptions(e);
    // process.exit(1);
});
process.on("unhandledRejection", e => {
    logExceptions(e);
    // process.exit(1);
});

app.use('/auth/v1', v1);

app.get('/auth/hello', (req: ei.Request, res: ei.Response) => {
    if(req) {
        res.status(200).json({"hello": "world"});
    }
});

app.use('/', function(req, res, next) {
    if (req.url.endsWith('/') && !path.extname(req.url)) {
        res.redirect(301, config.mmwProdUrl)
    }
    next();
});

app.use('/auth/v1', v1);

app.get('/getReferralConstants', referralController.getReferralConstants);

app.get("/:referralKey", async (req: ei.Request, res: ei.Response) => {
    if(await referralService.isValidReferralKey(req.params.referralKey)) {
        res.writeHead(301, {
            Location: config.mmwSiteUrl
        }).end();
    } else {
        res.sendStatus(404);
    }
});

app.use((err : Error, req : ei.Request, res : ei.Response, _next : ei.NextFunction) => {

    // console.log(err);

    const statusCode =  500;
    const message = err.message || "Internal Server Error";
    res.status(statusCode)
        .json({message : message});
});
app.listen(config.port, () => console.log("app is running on ", config.port));
