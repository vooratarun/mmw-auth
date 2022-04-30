const redisKeys = {
    test: 'test',
    users: 'users',
    usersOtp: (userId: string) => {
        return `users!${userId}!otp`
    },
    expiredJWT: (authToken?: string) => {
        return `expired!${authToken}!token`
    },
    userReferral: (userId: string) => {
        return `user!${userId}!referrals`
    }
};

export default redisKeys;