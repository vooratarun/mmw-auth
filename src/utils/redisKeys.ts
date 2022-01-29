const redisKeys = {
    test: 'test',
    users: 'users',
    usersOtp: (userId: string) => {
        return `users!${userId}!otp`
    },
    expiredJWT: (authToken?: string) => {
        return `expired!${authToken}!token`
    }
};

export default redisKeys;