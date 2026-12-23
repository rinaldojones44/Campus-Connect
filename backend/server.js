import 'dotenv/config'
import express from 'express'
import dns from "node:dns";

import { dbConnect } from './Config/db.js'

import announcementRouter from './Routes/announcementRoutes.js'
import eventRouter from './Routes/eventRoutes.js'
import userRouter from './Routes/userRoutes.js'
import materialRoutes from './Routes/materialRoutes.js'
import attendenceRoutes from './Routes/attendenceRoutes.js'
import profileRoutes from './Routes/profileRoutes.js'
import adminRoutes from './Routes/adminRoutes.js'

import cors from 'cors'


dns.setServers(["8.8.8.8", "1.1.1.1"]);

const app = express()

app.get('/' , (req,res)=>{

    res.send("Welcome to campus connect")
})


  

app.get('/about' , (req,res)=>{

    res.send("Campus Connect helps students connect with their campus.")
})

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://campus-connect-topaz-five.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}))
app.use(express.json())


app.use('/api/campus' , announcementRouter)
app.use('/api/campus' , eventRouter)
app.use('/api/campus',userRouter)
app.use('/api/campus',materialRoutes)
app.use('/api/campus',attendenceRoutes)
app.use('/api/campus',profileRoutes)
app.use('/api/campus',adminRoutes)
const PORT = process.env.PORT || 5000



const startApp = async()=>{

      try{

         await dbConnect()

         app.listen(PORT, ()=>{

            console.log("Server is running")
         })
      }
      catch(error){

        console.log(error)
      }
}

startApp()