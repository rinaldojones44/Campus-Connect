import mongoose from 'mongoose'

const materialSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true
    },

    subject:{
        type:String,
        required:true
    },

    department:{

        type:String,
        required:true
        
    },

    semester:{

        type:Number,
        min:1,
        max:8,
        required:true,

    },

    file:{
        type:String,
        required:true
    },
    uploadedBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },
     createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
     },
},{timeStamp:true})

const Material = mongoose.model('Material', materialSchema)

export default Material