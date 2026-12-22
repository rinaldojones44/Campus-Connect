import mongoose from 'mongoose'


export const dbConnect =  ()=>{


mongoose.connect(process.env.MONGODB_URI)
.then(()=>console.log("Database connected"))
.catch((error)=>console.log(error))
}