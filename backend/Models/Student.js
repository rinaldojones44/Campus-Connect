import mongoose from 'mongoose'

const studentSchema = new mongoose.Schema({

     studentName :{
        type:String,
        required:true
    },

    department:{

        type:String,
        required:true
    },

    registerNumber:{

        type:String,
        required:true,
        unique:true

    },

    batch:{
        type:String,
        required:true
    },

    phoneNumber:{
        type:String,
        required:true,
        unique:true,
        minlength:10,
       
    },

    address:{
        type:String,
        required:true
    },

    status:{
        type:String,
        enum:["Active","Graduated","Discontinue"],
        default:"Active",
       
    },

    courseCompletionStatus : {

        type:String,
        enum:["Pending" , "Cleared" , "Arrear" ],
        default:"Pending"
    }

    
}, {timestamps:true})

const Student =  mongoose.model("Student", studentSchema)

export default Student

