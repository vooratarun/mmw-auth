export interface UserInterface {
    id: string,
    username ?: string,
    mobile_no ?: string,
    email?: string,
    createdAt ?: string,
    updatedAt ?: string
}

export interface OnboardingInterface {
    name?: string,
    state_id: string,
    device_token: string
}