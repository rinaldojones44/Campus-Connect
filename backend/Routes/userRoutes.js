import { registerUser , loginUser , getUser } from "../Controllers/userController.js";
import express from 'express'
import { authMiddleware } from "../Middleware.js/authMiddleware.js";
import { loginRateLimit, otpRequestRateLimit, otpVerificationRateLimit } from "../Middleware.js/otpRateLimit.js";

import { otpVerification, requestOtp , verifyPasswordChangeOtp} from "../Controllers/otpController.js";
import { passwordChange, forgotPasswordReset } from "../Controllers/passwordChangeController.js";

const route = express.Router()

route.post('/register', registerUser)
route.post('/login', loginRateLimit, loginUser)
route.get('/user', authMiddleware, getUser)

route.post('/request-otp', otpRequestRateLimit, requestOtp)
route.post('/request-otp/verify', otpVerificationRateLimit, otpVerification)
route.post('/request-otp/password-change/',authMiddleware,requestOtp)
route.post('/request-otp/password-change/verify',authMiddleware, verifyPasswordChangeOtp)

route.put('/password-change',authMiddleware,passwordChange)
route.put('/forgot-password/reset',forgotPasswordReset)

export default route