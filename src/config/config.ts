import { configObj } from "../typescript_helpers/interfaces/config";
import { envValues } from "../typescript_helpers/type_aliases/config";

let env: envValues = <envValues | null>process.env.NODE_ENV || "development";

let config: configObj = {
    development: {
        auth_secret_key: "zHdguH0VPpPTJzCftRZelObX",
        port: 46645,
        redisConnection: {
            port: 6379,
            host: '127.0.0.1',
            db: 0,
            maxRetriesPerRequest: 100
        },
        redisOtpExpiry: 60 * 3, // 3 minutes,
        paymentServiceBaseUrl: 'http://35.154.221.203:4000/ps/',
		notificationServiceBaseUrl: 'http://35.154.221.203:3000/notification/',
        referralKeyLength: 15,
        mmwSiteUrl: 'http://localhost:3000/',
        mmwProdUrl: 'https://www.makemywin.com/',
        maxCreditsAllowed: 1000,
        referralBonus: 5,
        referredUserBonus: 10,
        minDepositForReferral: 100,
        bannerUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/banners/referral_banner.png",
        logoUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/logo/mmw-logo.png",
        shareText:  "Hey! Check out this awesome app that has highest win rate in fantasy cricket  - in just 3 clicks in 10 seconds! Use my referral code {referralKey} to signup on MakeMyWin and get 100% cashback off on your first cash deposit.\nDownload the app: {referralLink}"
    },
    "staging": {
        auth_secret_key: "zHdguH0VPpPTJzCftRZelObX",
        port: process.env.PORT || 3000,
        redisConnection: {
            port: 12577,
            host: 'redis-12577.c212.ap-south-1-1.ec2.cloud.redislabs.com',
            db: 0,
            maxRetriesPerRequest: 100,
            password: "wCK73JeHSp1f1wK4yZhBuWfzbs7WOBLt"
        },
        redisOtpExpiry: 60 * 3, // 3 minutes
        paymentServiceBaseUrl: 'http://35.154.221.203:4000/ps/',
		notificationServiceBaseUrl: 'http://35.154.221.203:3000/notification/',
        referralKeyLength: 15,
        mmwSiteUrl: 'http://3.111.140.16:3000/',
        mmwProdUrl: 'https://www.makemywin.com/',
        maxCreditsAllowed: 1000,
        referralBonus: 5,
        referredUserBonus: 10,
        minDepositForReferral: 100,
        bannerUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/banners/referral_banner.png",
        logoUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/logo/mmw-logo.png",
        shareText:  "Hey! Check out this awesome app that has highest win rate in fantasy cricket  - in just 3 clicks in 10 seconds! Use my referral code {referralKey} to signup on MakeMyWin and get 100% cashback off on your first cash deposit.\nDownload the app: {referralLink}"
    },
    "production": {
        auth_secret_key: "crlzX2vWoFSwvwLRatBbVczDiRUZ7M8a",
        port: process.env.PORT || 3000,
        redisConnection: {
            port: 10764,
            host: 'redis-10764.c212.ap-south-1-1.ec2.cloud.redislabs.com',
            db: 0,
            maxRetriesPerRequest: 100,
            password: "JcXbaOqVjfj7xYKiDdeNaFtBtWifRRfK"
        },
        redisOtpExpiry: 60 * 3, // 3 minutes
        paymentServiceBaseUrl: 'https://mmw-payment-prod-75xfeha6ha-el.a.run.app/ps/',
        notificationServiceBaseUrl: 'https://mmw-notify-prod-75xfeha6ha-el.a.run.app/notification/',
		appDownloadSMS: 'Get the MakeMyWin app and enjoy fantasy sports on the go! Click https://bit.ly/MakeMyWin_now to download and start playing!!! - MakeMyWin BATLNT'
    }
};

export default config[env];
