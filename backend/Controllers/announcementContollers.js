import Announcement from '../Models/Announcement.js'
import User from '../Models/User.js'
import sendEmail from '../utils/sendEmail.js'
import cloudinary from '../Config/cloudinary.js'
import {Readable} from  "node:stream" 

const uploadToCloudinary = (file)=>{

    return new Promise((resolve,reject)=>{

          const stream = cloudinary.uploader.upload_stream(
            
                {
                    resource_type:'raw',
                    folder:'campus-connect/announcement',
                    public_id:`${Date.now()}-${file.originalname}`
                },

            (error,result)=>{
                if(error) return reject(error)
                resolve(result)    
            }

          )

        Readable.from([file.buffer]).pipe(stream)
    })
}

export const getAnnouncement = async(req,res)=>{

       try{

        const announcement = await Announcement.find()

       res.status(200).json(announcement)
       }

       catch(error){

        res.status(500).json({message:error.message})
       }
}
export const getMyAnnouncement = async(req,res)=>{

       try{

        const announcement = await Announcement.find({
            createdBy:req.user._id
        })

       res.status(200).json(announcement)
       }

       catch(error){

        res.status(500).json({message:error.message})
       }
}

export const getOneAnnouncement = async(req,res)=>{
   try{
     const {id} = req.params

     const announcement = await Announcement.findById(id)

        

     if(!announcement){
        res.status(404).json({message:"Announcement not found"})
     }

     res.status(200).json(announcement)
    }

    catch(error){

         res.status(500).json({message:error.message})
    }
}

export const createAnnouncement = async(req,res)=>{

    try{

     const result = req.file ? await uploadToCloudinary(req.file) : null

     const {title,content,author} = req.body

     const create = await Announcement.create({

         title,
         content,
         author,
         file:result?.secure_url,
         createdBy: req.user._id
     })

     const students  = await User.find({role:"student"}).select("email")

     await Promise.allSettled(
         students.map((student)=>
         sendEmail(
             student.email,
             `Announcement : ${title}`,
             
             `${content} 
              By , ${author},

              Regards,
              Campus connect team`,
         ))
     )

     res.status(200).json(create)
    }

    catch(error){

        res.status(500).json({message:error.message})
    }

   
}

export const updateAnnouncement = async(req,res) => {
  
    try{
     const {id} = req.params

     const{title,content,author}= req.body

    const announcement = await Announcement.findByIdAndUpdate(id,{
        title,
        content,
        author,
    },{new:true , runValidators:true})
    if(!announcement){
        res.status(404).json({message:"Announcement not found"})
    }

    
    if(req.file){
         const result = await uploadToCloudinary(req.file)
         announcement.file = result.secure_url
    }

     await announcement.save()

     res.status(200).json(announcement)
    }

    catch(error){

        res.status(500).json({message:error.message})
    }
}

export const deleteAnnouncement = async(req,res)=>{
    try{
      const {id} = req.params

      const deleted = await Announcement.findByIdAndDelete(id)
      if(!deleted){
          return res.status(404).json({message:"Announcement not found"})
      }
      res.status(200).json(" Announcement Deleted Successfully")
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}