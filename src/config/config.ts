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
		jwtExpiry: 60 * 60 * 24 * 60, // 2 months
        paymentServiceBaseUrl: 'http://35.154.221.203:4000/ps/',
		notificationServiceBaseUrl: 'http://35.154.221.203:3000/notification/',
        referralKeyLength: 6,
        mmwSiteUrl: 'http://localhost:3000/',
        mmwProdUrl: 'https://www.makemywin.com/',
        maxReferralCount: 200,
        maxCreditsAllowed: 300000,
        referralBonus: 1,
        referredUserBonus: 2,
        minDepositForReferral: 2,
        bannerUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/banners/referral_banner.png",
        logoUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/logo/mmw-logo.png",
        shareText:  "Hey! Join me in winning real money together on the best fantasy sports app MakeMyWin -  highest win rate in fantasy cricket  - in just 3 clicks in 10 seconds! Click here & join using my referral link: {referralLink} to get\n- Earn 25% returns on every game in just 3 hours!!!\n- Instant Withdrawals with UPI ID - no document uploads required\n- AI-powered AutoCreate Team Creation - Create 100+ teams in just 10 mins\n- Lot of Winnings and lot of fun!!! \n- My Invite Code - {referralKey}"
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
		jwtExpiry: 60 * 60 * 24 * 60, // 2 months
        paymentServiceBaseUrl: 'http://35.154.221.203:4000/ps/',
		notificationServiceBaseUrl: 'http://35.154.221.203:3000/notification/',
        referralKeyLength: 6,
        mmwSiteUrl: 'http://auth-staging.makemywin.com/',
        mmwProdUrl: 'https://www.makemywin.com/',
        maxReferralCount: 200,
        maxCreditsAllowed: 300000,
        referralBonus: 1,
        referredUserBonus: 2,
        minDepositForReferral: 2,
        bannerUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/banners/referral_banner.png",
        logoUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/logo/mmw-logo.png",
        shareText:  "Hey! Join me in winning real money together on the best fantasy sports app MakeMyWin -  highest win rate in fantasy cricket  - in just 3 clicks in 10 seconds! Click here & join using my referral link: {referralLink} to get\n- Earn 25% returns on every game in just 3 hours!!!\n- Instant Withdrawals with UPI ID - no document uploads required\n- AI-powered AutoCreate Team Creation - Create 100+ teams in just 10 mins\n- Lot of Winnings and lot of fun!!! \n- My Invite Code - {referralKey}"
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
		jwtExpiry: 60 * 60 * 24 * 60, // 2 months
        paymentServiceBaseUrl: 'https://mmw-payment-prod-75xfeha6ha-el.a.run.app/ps/',
        // notificationServiceBaseUrl: 'https://mmw-notify-prod-75xfeha6ha-el.a.run.app/notification/',
        notificationServiceBaseUrl: 'https://prodmmw.makemywin.com/notification/',

        appDownloadSMS: 'Get the MakeMyWin app and enjoy fantasy sports on the go! Click https://bit.ly/MakeMyWin_now to download and start playing!!! - MakeMyWin BATLNT',


        referralKeyLength: 6,
        mmwSiteUrl: 'https://www.makemywin.com/',
        mmwProdUrl: 'https://www.makemywin.com/',
        maxReferralCount: 20,
        maxCreditsAllowed: 100000,
        referralBonus: 10,
        referredUserBonus: 10,
        minDepositForReferral: 25,
        bannerUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/banners/referral_banner.png",
        logoUrl: "https://makemywin.s3.ap-south-1.amazonaws.com/static-assets/images/logo/mmw-logo.png",
        shareText: "Hey! Join in winning real money together on the amazing and simple sports fantasy app - Referral Code - {referralKey} at  https://www.makemywin.com"

    }
};

// the one who got referred.....
//referredUserBonus: 10,
// shareText:  "Hey! Join me in winning real money together on the best fantasy sports app MakeMyWin -  highest win rate in fantasy cricket  - in just 3 clicks in 10 seconds! Click here & join using my referral link: {referralLink} to get\n- Earn 25% returns on every game in just 3 hours!!!\n- Instant Withdrawals with UPI ID - no document uploads required\n- AI-powered AutoCreate Team Creation - Create 100+ teams in just 10 mins\n- Lot of Winnings and lot of fun!!! \n- My Invite Code - {referralKey}",

export default config[env];
