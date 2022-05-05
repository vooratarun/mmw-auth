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
    },
	userAuth: (userId: string) => {
		return `users!${userId}!logged_in!jwt`
	}
};

export default redisKeys;