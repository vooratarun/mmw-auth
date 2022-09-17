export interface UserInterface {
    id: string,
    username ?: string,
	name?: string,
    mobile_no ?: string,
    email?: string,
    createdAt ?: string,
    updatedAt ?: string,
    dob ?: Date,
    address? : JSON,
    state_id? : StateInterface,
    country : "India",
    gender? : string

}


export interface StateInterface {
    name: string,
    id: string,
    createdAt : string,
    updatedAt: string
}
/*
    {
       address_line : "sddf",
       "state" : "sdfdsf",
       "pin" : "521324",
       "city" : "Hyderabad"
    }

 */

export interface  AddressInterface {
    address_line?: string,
    city?: string,
    pin? : string
}

export interface OnboardingInterface {
    name?: string,
    state_id?: string,
    device_token?: string,
	show_onboarding?: boolean,
    dob? : Date
}


export interface UserOTPInterface {
    id: string,
    user_id: string,
    otp: string
}
