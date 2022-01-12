import { configObj } from "../typescript_helpers/interfaces/config";
import { envValues } from "../typescript_helpers/type_aliases/config";

let env: envValues = <envValues | null>process.env.NODE_ENV || "development";

let config: configObj = {
    development: {
        auth_secret_key: "zHdguH0VPpPTJzCftRZelObX",
        gmail_user: "",
        gmail_oauth_client_id: "",
        gmail_oauth_client_secret: "",
        gmail_oauth_redirect_uri: "",
        gmail_oauth_refresh_token: "",
        port: 46645,
        redisConnection: {
            port: 6379,
            host: '127.0.0.1',
            db: 0,
            maxRetriesPerRequest: 100
        },
        redisOtpExpiry: 60 * 3 // 3 minutes
    },
    "staging": {

    },
    "production": (function makeStringifiedJsonAsJson() {
        let configObj: any = {};
        function convertToJson(value: any) {
            try {
                let tempVal = JSON.parse(value);
                return tempVal;
            }
            catch (err) {
                return value;
            }
        }
        for (let key in process.env) {
            configObj[key] = convertToJson(process.env[key]);
        }
        return configObj;
    }())
}

export default config[env];
