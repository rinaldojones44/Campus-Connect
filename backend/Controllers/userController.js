import User from "../Models/User.js";
import crypto from 'crypto'
import bcrypt from 'bcryptjs'

import PendingRegister from "../Models/PendingRegister.js";
import PendingLogin from "../Models/PendingLogin.js";
import { escapeRegex, hasActiveMemberRecord } from "../utils/checkSidebarAccess.js";

export const registerUser = async(req,res)=>{
 
    try{
      const {name,email,password,department,registerNumber} = req.body

      const purpose = "register"

      const normalizedName = typeof name === "string" ? name.trim() : ""
      const normalizedEmail = typeof email === "string" ? email.trim().toLowerCase() : ""
      const normalizedRegisterNumber = typeof registerNumber === "string" ? registerNumber.trim() : ""

      if(!normalizedName || !normalizedEmail || !password || !normalizedRegisterNumber ){
        return res.status(409).json({
            message:"All fields required"
        })
      }

      const existingUser = await User.findOne({
        email: { $regex: new RegExp(`^${escapeRegex(normalizedEmail)}$`, "i") }
      })
     
      if(existingUser ){
        return res.status(409).json({message:"User already exist"})
      }

      const hashedPassword = await bcrypt.hash(password, 10)
      
      const user = await PendingRegister.findOneAndUpdate(
        { email: normalizedEmail },
        {
          $set: {
            name: normalizedName,
            email: normalizedEmail,
            department,
            registerNumber: normalizedRegisterNumber,
            password : hashedPassword,
            purpose:purpose,
            expiresAt:new Date(Date.now()+5*60*1000)
          }
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      )

      res.status(200).json({
        message:"User Registered successfully",
        user:{
            id:user._id,
            name :user.name,
            email:user.email,
            department:user.department,
            registerNumber:user.registerNumber,
            role:user.role
        }
      })
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const loginUser = async(req,res)=>{

     try{

        const{email,password,registerNumber} = req.body

        const normalizedEmail = typeof email === "string" ? email.trim() : ""
        const normalizedRegisterNumber = typeof registerNumber === "string" ? registerNumber.trim() : ""

        if(!normalizedEmail || !password || !normalizedRegisterNumber){
           return res.status(400).json({message:"Email, register number, and password are required"})
        }

        const user = await User.findOne({
          email: { $regex: new RegExp(`^${escapeRegex(normalizedEmail)}$`, "i") },
          registerNumber: { $regex: new RegExp(`^\\s*${escapeRegex(normalizedRegisterNumber)}\\s*$`, "i") }
        })

        if(!user){
           return res.status(400).json({message:"Invalid Email or Register Number"})
        }
        
        const isMatch = await bcrypt.compare(password,user.password)

        if(!isMatch){
           return res.status(400).json({message:"Invalid  Password"})
        }

        const loginId = crypto.randomBytes(32).toString("hex")

        await PendingLogin.create({
          userId:user._id,
          loginId,
          expiresAt:new Date(Date.now()+5*60*1000)
    })

    res.status(200).json({message:"Password Verified",loginId})

       
     }
     catch(error){
        res.status(500).json({message:error.message})
     }
}

export const getUser = async(req,res)=>{

  try{

     const user = await User.findById(req.user._id)
            .select("-password")

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

    const hasSidebarAccess = user.role !== "admin" && await hasActiveMemberRecord(user.registerNumber)

    res.status(200).json({
      user: {
        ...user.toObject(),
        hasSidebarAccess
      }
    })

  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}