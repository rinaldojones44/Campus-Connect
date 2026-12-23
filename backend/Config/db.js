import mongoose from 'mongoose'


export const dbConnect = async () => {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("Database connected")
}