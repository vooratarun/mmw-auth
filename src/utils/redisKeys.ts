const redisKeys = {
    test: 'test',
    users: 'users',
    usersOtp: (userId: string) => {
        return `users!${userId}!otp`
    }
};

export default redisKeys;