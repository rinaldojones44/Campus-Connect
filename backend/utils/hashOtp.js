import crypto from "crypto";

const hashOtp = (otp)=>{

    const hash = crypto
           .createHmac("sha256",process.env.OTP_SECRET_KEY)
           .update(otp.toString())
           .digest("hex")

    return hash
}

export default hashOtp