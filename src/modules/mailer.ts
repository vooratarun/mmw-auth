const nodemailer = require("nodemailer");
const { google } = require("googleapis");
import config from "../config/config";

const CLIENT_ID = config.gmail_oauth_client_id
const CLIENT_SECRET = config.gmail_oauth_client_secret
const REDIRECT_URI = config.gmail_oauth_redirect_uri
const REFRESH_TOKEN = config.gmail_oauth_refresh_token
const USER = config.gmail_user
const oAuth2client = new google.auth.OAuth2(CLIENT_ID, CLIENT_SECRET, REDIRECT_URI);
oAuth2client.setCredentials({ refresh_token: REFRESH_TOKEN })

export const sendMail = async (from: String, to: String, subject: String, mailBody: String) => {
    try {
        const accessTokn = await oAuth2client.getAccessToken();

        let transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                type: 'OAuth2',
                user: USER,
                clientId: CLIENT_ID,
                refreshToken: REFRESH_TOKEN,
                clientSecret: CLIENT_SECRET,
                accessToken: accessTokn
            }
        });

        let info = await transporter.sendMail({
            from: from, // sender address
            to: to, // list of receivers
            subject: subject, // Subject line
            text: mailBody, // plain text body
        });

        return info;
    } catch (e) {
        return e;
    }
}