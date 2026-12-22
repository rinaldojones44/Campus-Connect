import mongoose from 'mongoose'


const StudentProfileSchema = new mongoose.Schema({

    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true,
        unique:true
    },

    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    department:{
        type:String,
        enum:["BBA","B.com","B.A Tamil","B.A .English","Bsc .Computer Science","Bsc .Chemistry","Bsc .Physics","Bsc .Zoology","Bsc .Maths","Bsc .Botany",
            "MBA","MCA","M.com","Msc .Computer Science","Msc .Chemistry","Msc .Physics","Msc .Zoology","Msc .Maths","Msc .Botany"],
        required:true
    },

    batch:{
        type:String,
        required:true
        
    },

    dateOfBirth:{

        type:String,
        required:true

    },

    registerNumber:{
        type:String,
        required:true
    },
  
    
 
    phoneNumber:{
        type:String,
        required:true
    },

    dateOfBirth:{
        type:String,
        required:true
    },

    bloodGroup:{
        type:String,
        enum:["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"]
    },

    address:{
        type:String,
        required:true
    }
    


},{timeStamp:true})


const StudentProfile = mongoose.model('StudentProfile',StudentProfileSchema)

export default StudentProfile