// "use strict";

// Dependencies
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
require('dotenv').config();

// Requiremets
import config from "./config/config";
import {logExceptions} from "./utils/logger";
import {LoggerStream} from './config/winston';

// Routes
import v1 from "./routes/v1/index";
import * as ei from "./typescript_helpers/interfaces/express";

const app = express();

console.log(process.env.NODE_ENV);

// Middlewares
app.use(morgan("combined", { stream: new LoggerStream() })); // Morgan is used for logging the API Requests
app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(helmet()); //Helmet helps you secure your Express apps by setting various HTTP headers(contentSecurityPolicy,xssFilter,referrerPolicy etc).

process.on("uncaughtException", e => {
    logExceptions(e);
    process.exit(1);
});
process.on("unhandledRejection", e => {
    logExceptions(e);
    process.exit(1);
});

app.use('/auth/v1', v1);

app.get('/auth/hello', (req: ei.Request, res: ei.Response) => {
    if(req) {
        res.status(200).json({"hello": "world"});
    }
});

app.use('/auth/v1', v1);

app.use((err : Error, req : ei.Request, res : ei.Response, _next : ei.NextFunction) => {

    // console.log(err);

    const statusCode =  500;
    const message = err.message || "Internal Server Error";
    res.status(statusCode)
        .json({message : message});
});
app.listen(config.port, () => console.log("app is running on ", config.port));
