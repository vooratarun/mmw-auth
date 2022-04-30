export interface UserInterface {
    id: string,
    username ?: string,
	name?: string,
    mobile_no ?: string,
    email?: string,
    createdAt ?: string,
    updatedAt ?: string,
    referralKey ?: string
}

export interface OnboardingInterface {
    name?: string,
    state_id?: string,
    device_token?: string,
	show_onboarding?: boolean
}
