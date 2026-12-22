import mongoose from 'mongoose'

const pendingLoginSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User',
        required:true
    },

    loginId:{
        type:String,
        required:true
    },
    
    expiresAt:{
        type:Date,
        required:true
    },
    
},{timestamps:true})

pendingLoginSchema.index({expiresAt:1},{expireAfterSeconds:0})

const PendingLogin = mongoose.model('PendingLogin',pendingLoginSchema)

export default PendingLogin
