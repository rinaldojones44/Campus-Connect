import OtpVerification from '../Models/Otp.js'
import PendingRegister from '../Models/PendingRegister.js'
import crypto from "crypto"
import genrateOtp from '../utils/genrateOtp.js'
import hashOtp from '../utils/hashOtp.js'
import sendOtpEmail from '../utils/sendOtpEmail.js'
import User from '../Models/User.js'
import PendingLogin from '../Models/PendingLogin.js'
import jwt from "jsonwebtoken";

const maxAttempts = 5
const otpLifetimeMs = 5*60*1000



const hashesMatch = (storedHash, enteredHash) => {
    const stored = Buffer.from(storedHash,"hex")
    const entered = Buffer.from(enteredHash,"hex")
    return stored.length === entered.length && stored.length > 0 && crypto.timingSafeEqual(stored,entered)
}

export const requestOtp = async(req,res)=>{
    console.log("STEP 1: OTP controller reached")
    try{
        const {email,purpose,loginId} = req.body

         console.log("STEP 2: Purpose:", purpose)
        

        if(
            (purpose !== "register" && purpose !== "login" && purpose!=="password change" && purpose!=="forgot password") ||
            (purpose === "register" && (typeof email !== "string" || !email)) ||
            (purpose === "login" && (typeof loginId !== "string" || !loginId)) ||
            (purpose === "forgot password" && (typeof email !== "string" || !email))
        ){
            return res.status(400).json({message:"A valid purpose and required identifier are required"})
        }

        const now = new Date()
        const otp = genrateOtp()
        const otpHash = hashOtp(otp)
        const expiresAt = new Date(now.getTime()+otpLifetimeMs)
        

        if(purpose === "register"){

        const pendingRegister = await PendingRegister.findOne({email})

        if(!pendingRegister || (pendingRegister.expiresAt && pendingRegister.expiresAt <= now)){
            return res.status(404).json({message:"Pending registration not found or expired"})
        }

        let otpRecord = await OtpVerification.findOne({email,purpose:"register"})
        if(otpRecord){
            if(otpRecord.attempts >= maxAttempts){
                return res.status(429).json({message:"Maximum OTP attempts exceeded"})
            }
        }

        otpRecord = await OtpVerification.findOneAndUpdate(
            {email,purpose:"register"},
            {
                $set:{
                    otpHash,
                    expiresAt,
                    attempts:0
                }
            },
            {upsert:true,new:true,setDefaultsOnInsert:true}
        )

        console.log("OTP: Starting email delivery")


         await sendOtpEmail(email,otp,purpose)

        console.log("OTP: Email delivery completed")

         res.status(200).json({message:"Otp Sent Successfully"})
    }




        if(purpose === "login"){

        console.log("STEP 3: Login OTP started")

            if(!loginId){
                return res.status(400).json({message:"loginId is missing"})
            }

          const pendingLogin =   await PendingLogin.findOne({loginId})

          if(!pendingLogin){
            return res.status(400).json({message:"Pending Login Not Found"})
          }

        //   console.log(pendingLogin)

          if(pendingLogin.expiresAt<=new Date()){

            return res.status(400).json({message:"Login Session Expired"})
          }

          const user  = await User.findById(
            pendingLogin.userId
          )

          if(!user){
            return res.status(404).json({message:"User not found"})
          }

          await OtpVerification.findOneAndUpdate(
            {loginId,purpose:"login"},
            {
                $set:{
                    email:user.email,
                    otpHash,
                    expiresAt:pendingLogin.expiresAt,
                    attempts:0
                }
            },
            {upsert:true,new:true,setDefaultsOnInsert:true}
          )

          await sendOtpEmail(user.email, otp, "login")

           return res.status(200).json({message:"OTP sent successfully"})
        }

if (purpose === "password change") {

    if (!req.user?.email) {
        return res.status(401).json({
            message: "Unauthorized user"
        })
    }

    const email = req.user.email

    

    await OtpVerification.findOneAndUpdate(
        { email,purpose: "password change" },
        {
            $set: {
                otpHash,
                expiresAt,
                attempts: 0
            }
        },
        {
            upsert: true,
            new: true,
            setDefaultsOnInsert: true
        }
    )

    await sendOtpEmail(email, otp, purpose)

    return res.status(200).json({
        message: "OTP sent successfully"
    })
}

if (purpose === "forgot password") {
    const user = await User.findOne({email})
    if(!user){
        return res.status(404).json({message:"User not found"})
    }

    const existingOtp = await OtpVerification.findOne({email,purpose:"forgot password"})
    if(existingOtp && existingOtp.attempts >= maxAttempts){
        return res.status(429).json({message:"Maximum OTP attempts exceeded"})
    }

    await OtpVerification.findOneAndUpdate(
        {email,purpose:"forgot password"},
        {
            $set:{
                otpHash,
                expiresAt,
                attempts:0
            }
        },
        {upsert:true,new:true,setDefaultsOnInsert:true}
    )

    await sendOtpEmail(email,otp,purpose)

    return res.status(200).json({message:"OTP sent successfully"})
}
       
    }catch(error){
        console.error(error)
        console.log(error.stack)
        return res.status(500).json({message:"Unable to send OTP"})
    }
}

export const otpVerification = async(req,res)=>{
    try{
        const {email,otp,purpose,loginId} = req.body

        if(
            (purpose !== "register" && purpose !== "login" && purpose !=="password change" && purpose !== "forgot password") || 
            typeof otp !== "string" ||
            !/^\d{6}$/.test(otp) ||
            (purpose === "register" && (typeof email !== "string" || !email)) ||
            (purpose === "login" && (typeof loginId !== "string" || !loginId)) ||
            (purpose === "forgot password" && (typeof email !== "string" || !email))
        ){
            return res.status(400).json({message:"A valid purpose, six-digit OTP, and required identifier are required"})
        }

        const now = new Date()
        let pendingRegister = null
        let pendingLogin = null
        let otpRecord = null

        if(purpose === "register"){
            pendingRegister = await PendingRegister.findOne({email})
            if(!pendingRegister || (pendingRegister.expiresAt && pendingRegister.expiresAt <= now)){
                return res.status(400).json({message:"Pending registration is invalid or expired"})
            }

            otpRecord = await OtpVerification.findOne({email,purpose})
        }else if(purpose === "forgot password"){
            const user = await User.findOne({email})
            if(!user){
                return res.status(404).json({message:"User not found"})
            }

            otpRecord = await OtpVerification.findOne({email,purpose})
        }else{
            pendingLogin = await PendingLogin.findOne({loginId})
            if(!pendingLogin || !pendingLogin.expiresAt || pendingLogin.expiresAt <= now){
                return res.status(400).json({message:"Pending login is invalid or expired"})
            }

            otpRecord = await OtpVerification.findOne({loginId,purpose})
        }

        if(!otpRecord){
            return res.status(404).json({message:"OTP not found"})
        }

        if(otpRecord.expiresAt <= now){
            return res.status(400).json({message:"OTP expired"})
        }

        if(otpRecord.attempts >= maxAttempts){
            return res.status(429).json({message:"Maximum OTP attempts exceeded"})
        }

        const enteredOtpHash = hashOtp(otp)
        const isOtpMatch = hashesMatch(otpRecord.otpHash,enteredOtpHash)

        if(!isOtpMatch){
            const attemptUpdate = await OtpVerification.findOneAndUpdate(
                {_id:otpRecord._id,attempts:{$lt:maxAttempts}},
                {$inc:{attempts:1}}
            )

            if(!attemptUpdate){
                return res.status(429).json({message:"Maximum OTP attempts exceeded"})
            }

            return res.status(400).json({message:"Invalid OTP"})
        }

        const consumedOtp = await OtpVerification.findOneAndDelete({
            _id:otpRecord._id,
            otpHash:otpRecord.otpHash,
            expiresAt:{$gt:new Date()},
            attempts:{$lt:maxAttempts}
        })

        if(!consumedOtp){
            return res.status(400).json({message:"OTP expired or already used"})
        }

     if(purpose ==="register"){
        await User.create({
            name:pendingRegister.name,
            email:pendingRegister.email,
            password:pendingRegister.password,
            department:pendingRegister.department,
            registerNumber:pendingRegister.registerNumber
        })

     await PendingRegister.deleteOne({_id:pendingRegister._id})
     return res.status(200).json({message:"OTP verification successful"})

       
    }

    if(purpose ==="login"){

        const user = await User.findById(pendingLogin.userId)
        if(!user){
            return res.status(404).json({message:"User not found"})
        }

        const consumedPendingLogin = await PendingLogin.findOneAndDelete({
            _id:pendingLogin._id,
            expiresAt:{$gt:new Date()}
        })

        if(!consumedPendingLogin){
            return res.status(400).json({message:"Pending login expired or already used"})
        }

        const token = jwt.sign(
            {id:user._id,role:user.role},
            process.env.JWT_SECRET_KEY,
            {expiresIn:"30d"}
        )

        return res.status(200).json({
            message:"Login successful",
            token,
            user:{
                _id:user._id,
                id:user._id,
                name:user.name,
                email:user.email,
                department:user.department,
                registerNumber:user.registerNumber,
                status:user.status,
                role:user.role
            }
        })

    }

    if(purpose === "forgot password"){
        const user = await User.findOne({email})
        if(!user){
            return res.status(404).json({message:"User not found"})
        }

        const resetToken = jwt.sign(
            {id:user._id,email:user.email,purpose:"forgot password"},
            process.env.JWT_SECRET_KEY,
            {expiresIn:"10m"}
        )

        return res.status(200).json({
            message:"OTP verification successful",
            resetToken
        })
    }

   
        
       
    }catch(error){
        console.error(error)
        console.log(error.stack)
        return res.status(500).json({message:"Unable to verify OTP"})
    }

}

export const verifyPasswordChangeOtp = async(req,res)=>{

    try{

        const {otp} = req.body

        const email = req.user.email

        if(!email){
           return  res.status(400).json({message:"Unauthorized user"})
        }

        const otpRecord = await OtpVerification.findOne({email,purpose:"password change"})

        const enteredOtpHash = hashOtp(otp)

        const isOtpMatch = hashesMatch(
          otpRecord.otpHash,
          enteredOtpHash
              )
        
        if(!isOtpMatch){
           return  res.status(400).json({message:"Invalid otp"})
        }

        res.status(200).json({message:"Otp verification successfully"})

    }
    catch(error){

         console.error(error)
        console.log(error.stack)
        return res.status(500).json({message:"Unable to verify OTP"})

    }
}