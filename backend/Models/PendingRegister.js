import mongoose from 'mongoose'

const pendingRegisterSchema = new mongoose.Schema({

     name:{
       
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true
    },

    password:{

        type:String,
        required:true
    },

    department:{
        type:String,
        enum:["BBA","B.com","BCA","B.A Tamil","B.A .Tamil","B.A .English","Bsc .Computer Science","Bsc .Chemistry","Bsc .Physics","Bsc .Zoology","Bsc .Maths","Bsc .Botany",
            "MBA","MCA","M.com","M.A .Tamil","M.A .English","Msc .Computer Science","Msc .Chemistry","Msc .Physics","Msc .Zoology","Msc .Maths","Msc .Botany" ,"IT Department"

        ]
    },

    registerNumber:{
        type:String,
        required:true
    },

   
   expiresAt:{
    type:Date,
   },

  
   


}, {timestamps:true})

pendingRegisterSchema.index({expiresAt:1},{expireAfterSeconds:0})

const PendingRegister = mongoose.model('PendingRegister' , pendingRegisterSchema)

export default PendingRegister