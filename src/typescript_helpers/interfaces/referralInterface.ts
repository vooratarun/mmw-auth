
export interface ReferralInterface {
    id: string,
    user_id: string,
    referral_id: string,
    user_status: string,
    user_credits: number,
    referral_credits: number,
    createdAt ?: string,
    updatedAt ?: string
}