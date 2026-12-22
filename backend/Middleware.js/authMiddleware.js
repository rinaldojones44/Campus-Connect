import jwt from 'jsonwebtoken'
import User from '../Models/User.js'

export const authMiddleware = async(req,res,next) =>{

       let token;

      

        if(req.headers.authorization && req.headers.authorization.startsWith("Bearer") ){

            try{

             token = req.headers.authorization.split(" ")[1]

            const decoded = jwt.verify(token , process.env.JWT_SECRET_KEY)

            req.user = await User.findById(decoded.id).select("-password")

            next()
            }

            catch(error){

                res.status(400).json({message:"No authorization ,token failed"})
            }
            
        }

        else{

            res.status(400).json({message:"No authorization , no token"})
        }

        

       }

export const professor = (req,res,next)=>{

     try{

         if(req.user && req.user.role==="professor"){
              
            next()
              
         }
         else {
             return res.status(403).json({message:"Professor access required"})
         }
     }
     catch(error){

        res.status(500).json({message:"Need professor access"})
     }
}

export const admin = (req,res,next)=>{

     try{

         if(req.user && req.user.role==="admin"){
              
            next()
              
         }
         else {
             return res.status(403).json({message:"Admin access required"})
         }
     }
     catch(error){

        res.status(500).json({message:"Need admin access"})
     }
}

