import User from "../Models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export const passwordChange = async(req,res)=>{

    try{

        const {newPassword , confirmPassword} = req.body

        const email = req.user.email

        if(!email){
            return res.status(400).json({message:"Unauthorized user"})
        }

        if(newPassword!==confirmPassword){

              return res.status(400).json({message:"Password does not matching"})

        }

        const hashedPassword = await bcrypt.hash(newPassword, 10)

        await User.findOneAndUpdate({email},
            {
            $set:{
                password:hashedPassword
            }
        },
            {new:true}
        )

        res.status(200).json({message:"Password Changed"})





    }
    catch(error){
        res.status(500).json({message:error.message})
        console.log(error.stack)
    }
}

export const forgotPasswordReset = async(req,res)=>{
    try{
        const {newPassword, confirmPassword, resetToken} = req.body

        if(!resetToken){
            return res.status(401).json({message:"Reset token is required"})
        }

        if(!newPassword || !confirmPassword){
            return res.status(400).json({message:"New password and confirm password are required"})
        }

        if(newPassword !== confirmPassword){
            return res.status(400).json({message:"Password does not matching"})
        }

        let decoded
        try{
            decoded = jwt.verify(resetToken, process.env.JWT_SECRET_KEY)
        }catch{
            return res.status(401).json({message:"Reset session expired or invalid. Please verify OTP again."})
        }

        if(decoded.purpose !== "forgot password" || !decoded.email){
            return res.status(401).json({message:"Invalid reset token"})
        }

        const hashedPassword = await bcrypt.hash(newPassword, 10)

        const updatedUser = await User.findOneAndUpdate(
            {email:decoded.email},
            {$set:{password:hashedPassword}},
            {new:true}
        )

        if(!updatedUser){
            return res.status(404).json({message:"User not found"})
        }

        return res.status(200).json({message:"Password Changed"})
    }
    catch(error){
        console.log(error.stack)
        return res.status(500).json({message:error.message})
    }
}