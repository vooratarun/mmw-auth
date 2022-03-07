import axios from 'axios';
import {Method} from '../typescript_helpers/interfaces/axiosInterface';

export function safeParse(data: any) {
    try {
        return JSON.parse(data);
    }
    catch(err) {
        return "";
    }
}

export function deepCopy<T>(data: T): T {
    try {
        return JSON.parse(JSON.stringify(data));
    }
    catch(err) {
        throw err;
    }
}

export function handleStringParam(value: any): string {
    if(value && typeof value === "string") return value;
    else return "";
}

export function generateOtp(): string {
    // Declare a digits variable
    // which stores all digits
    // let digits = '0123456789';
    // let OTP = '';
    // for (let i = 0; i < 6; i++ ) {
    //     OTP += digits[Math.floor(Math.random() * 10)];
    // }
    // return OTP;

    return '1111';
}

export async function hitAPI(url: string, method:Method, body: Object, token: string = null) {
    try {
        const response = await axios({
          url: `${url}`,
          method,
          data: body,
          headers: {
            Authorization: token
          }
        });
        return response.data;
      } catch(err) {
        console.log(err);
        return Promise.reject(err?.response?.data ?? err);
      }
}
