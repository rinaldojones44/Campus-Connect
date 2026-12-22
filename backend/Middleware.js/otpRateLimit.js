const createRateLimiter = ({limit,windowMs,message}) => {
    const clients = new Map()
    let calls = 0

    return (req,res,next) => {
        const now = Date.now()
        const key = req.ip || req.socket.remoteAddress || "unknown"
        let entry = clients.get(key)

        if(!entry || entry.resetAt <= now){
            entry = {count:0,resetAt:now+windowMs}
            clients.set(key,entry)
        }

        if(entry.count >= limit){
            res.setHeader("Retry-After",Math.ceil((entry.resetAt-now)/1000))
            return res.status(429).json({message})
        }

        entry.count += 1
        calls += 1

        if(calls % 256 === 0){
            for(const [clientKey,clientEntry] of clients){
                if(clientEntry.resetAt <= now){
                    clients.delete(clientKey)
                }
            }
        }

        return next()
    }
}

export const loginRateLimit = createRateLimiter({
    limit:10,
    windowMs:15*60*1000,
    message:"Too many login attempts. Please try again later."
})

export const otpRequestRateLimit = createRateLimiter({
    limit:10,
    windowMs:15*60*1000,
    message:"Too many OTP requests. Please try again later."
})

export const otpVerificationRateLimit = createRateLimiter({
    limit:20,
    windowMs:15*60*1000,
    message:"Too many OTP verification attempts. Please try again later."
})
