import { redisClient } from "../utils/redisConnection";

export default class RedisService {
    static async setKey(key: string, value: string, expiryTime?: number): Promise<any> {
        try {
            if(!expiryTime) {
                await redisClient.set(key, value);
            } else {
                await redisClient.set(key, value, 'EX', expiryTime);
            }
        } catch(err) {
            throw(err);
        }
    }

    static async getKey(key: string):Promise<any> {
        try {
            return await redisClient.get(key);
        } catch(err) {
            throw(err);
        }
    }

    static async deleteKey(key: string): Promise<any> {
        try {
            return await redisClient.del(key);
        } catch(err) {
            throw(err);
        }
    }
}