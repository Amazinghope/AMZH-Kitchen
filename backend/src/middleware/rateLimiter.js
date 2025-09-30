import rateLimit from "express-rate-limit";
import httpStatus from 'http-status'

const apiLimiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW * 60 * 1000),
    max: parseInt(process.env.TE_LIMIT_MAX),
    message:{
        status:httpStatus.TOO_MANY_REQUESTS,
        message: 'Too many request try again in 15minutes'
    },
    standardHeaders: true,// return rate limit info in the headers
    legacyHeaders: false,

})
export default apiLimiter