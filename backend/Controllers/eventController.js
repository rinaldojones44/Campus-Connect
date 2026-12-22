import Event from "../Models/Event.js";
import User from "../Models/User.js";
import sendEmail from "../utils/sendEmail.js";
import cloudinary from "../Config/cloudinary.js"
import {Readable} from "node:stream"


const uploadToCloudinary = (image)=>{

    return new Promise((resolve,reject)=>{

          const stream = cloudinary.uploader.upload_stream(
            
                {
                    resource_type:'raw',
                    folder:'campus-connect/event-image',
                    public_id:`${Date.now()}-${image.originalname}`
                },

            (error,result)=>{
                if(error) return reject(error)
                resolve(result)    
            }

          )

        Readable.from([image.buffer]).pipe(stream)
    })
}


export const getEvent = async(req,res)=>{

      try{

        const getData = await Event.find()

        res.status(200).json(getData)

      }
      catch(error){

        res.status(500).json({message:error.message})
      }
}
export const getMyEvents= async(req,res)=>{

      try{

        const getData = await Event.find({
          createdBy:req.user._id
        })

        res.status(200).json(getData)

      }
      catch(error){

        res.status(500).json({message:error.message})
      }
}

export const getMyEvent = async(req,res)=>{

       try{

        const event = await Event.find({
            createdBy:req.user._id
        })

       res.status(200).json(event)
       }

       catch(error){

        res.status(500).json({message:error.message})
       }
}

export const createEvent = async(req,res)=>{
 
    try{

      const result = req.file ? await uploadToCloudinary(req.file) : null
      const {title,content,date,time,venue,organizer,registerLink} = req.body

      const createData = await Event.create({
          
          title,
          content,
          date,
          time,
          venue,
          organizer,
          registerLink,
          image:result?.secure_url,
          createdBy: req.user._id
      })

      const students = await User.find({role:"student"}).select("email")

       await Promise.allSettled(
        students.map((student)=>
          sendEmail(
             student.email, //to
             `Event : ${title}`,// subject
             `Prof,${req.user.name} posted a new event ,
             for more information check campus connect website,

            Regards,
            Campus connect team`,
              
             

          )
        )
      )

     

      res.status(200).json(createData)
    }
    catch(error){
       
        res.status(500).json({message:error.message})

    }
}

export const updateEvent = async(req,res)=>{

    try{

      const existingEvent = await Event.findById(req.params.id)

      if(!existingEvent){
           
       return  res.status(404).json({message:"Event Not Found"})

      }

      const isAdmin = req.user.role==="admin"

      const isOwner = req.user.role==="professor" && existingEvent.createdBy?.toString() === req.user._id?.toString()

      if(!isAdmin && !isOwner){

        return res.status(403).json({message:"You are no authorized to update this event"})
      }

      const {id} = req.params

      const {title,content,date,time,venue,organizer,registerLink} = req.body

      const event = await Event.findByIdAndUpdate(id,{
        title,
        content,
        date,
        time,
        venue,
        organizer,
        registerLink,
        createdBy

      }, {new:true , runValidators:true})

       if(req.file){
         const result = await uploadToCloudinary(req.file)
         event.image = result.secure_url
         await event.save()
    }

      
      res.status(200).json(event)
    }
    catch(error){

        res.status(400).json({message:error.message })
    }
}

export const deleteEvent = async(req,res) =>{

    try{
    const {id} = req.params

    const deleted = await Event.findByIdAndDelete(id)
    if(!deleted){
        return res.status(404).json({message:"Event not found"})
    }
    res.status(200).json("Event deleted successfully")
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
     
}