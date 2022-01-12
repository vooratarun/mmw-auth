import config from "../config/config";
import Redis from 'ioredis';
import { logExceptions, logtraces } from "./logger";

export const redisClient = new Redis(config.redisConnection, {
    retryStrategy: function() {
        return 2000;
    },
    reconnectOnError: function() {
        return true;
    }
});

redisClient.on('error', (err: any) => {
    logExceptions(err);
});

redisClient.on('connect', () => {
    logtraces("connected to redis ", __filename)
});