import mongoose from 'mongoose'

const professorSchema = new mongoose.Schema({

    professorName :{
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

    degree:{

        type:String,
        required:true

    },

    phoneNumber:{
        type:String,
        required:true,
        unique:true,
        minlength:10,
        maxlength:10
    },

    address:{
        type:String,
        required:true
    },

    status:{
        type:String,
        enum:["Active","Resigned"],
        default:"Active"
    }

    
}, {timestamps:true})

const Professor =  mongoose.model("Professor", professorSchema)

export default Professor

