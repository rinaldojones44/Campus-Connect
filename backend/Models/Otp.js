import mongoose from "mongoose";

const otpSchema = new mongoose.Schema({

     email : {
        type:String,
        required:true
     },

     loginId : {

      type:String,
      required:function(){
         return this.purpose==="login"
      }
     },

     otpHash :{
        type:String,
        required:true
     },

     purpose:{
        type:String,
        enum:["register","login","password change","forgot password"],
        required:true
     },

     expiresAt:{
        type:Date,
        required :true
     },

     attempts:{
      type:Number,
      default:0
     }

     

     
} ,
{timestamps:true})

otpSchema.index({expiresAt:1},{expireAfterSeconds:0})


const OtpVerification = mongoose.model("otp" , otpSchema)

export default OtpVerification
