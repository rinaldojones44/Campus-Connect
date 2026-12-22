import Material from "../Models/Material.js"
import cloudinary from "../Config/cloudinary.js"
import {Readable} from "node:stream"
import sendEmail from "../utils/sendEmail.js";
import User from "../Models/User.js";

const uploadToCloudinary = (file)=>{

    return new Promise((resolve,reject)=>{

          const stream = cloudinary.uploader.upload_stream(
            
                {
                    resource_type:'raw',
                    folder:'campus-connect/materials',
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

export const getMaterial = async(req,res)=>{


    try{

    const response = await Material.find().populate('uploadedBy','name') 

    res.status(200).json(response)
    }

    catch(error){
        res.status(500).json({message:error.message})
    }



}

export const getMyMaterial = async(req,res)=>{

       try{

        const material = await Material.find({
            createdBy:req.user._id
        })

       res.status(200).json(material)
       }

       catch(error){

        res.status(500).json({message:error.message})
       }
}


export const postMaterial = async(req,res)=>{

    try{
        if(!req.file){
            return res.status(400).json({message:"please upload file"})
        }
       
        const result = await uploadToCloudinary(req.file)
         
        const {title,subject,department ,semester} = req.body

        const postData = await Material.create({

            title,
            subject,
            department,
            semester,
            file:result.secure_url,
            uploadedBy:req.user._id,
            createdBy: req.user._id

        })

        const students = await User.find({role:"student"}).select("email")

        console.log(students)

        await Promise.allSettled(
           
               students.map((student)=>

                sendEmail(
                student.email,
                `Material : ${title}`,
                `Prof,${req.user.name} has posted a ${title} material ,
                for more details and download the material , check the campus connect website,
                
                
                Regards,
                Campus Connect Team`
                )
                
            )
            
        )

        res.status(200).json(postData)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const  updateMaterial = async(req,res)=>{
  
    try{
    const {id}  = req.params

    const {title,subject,department,semester} = req.body

    const material = await Material.findById(id)
    if(!material){
        return res.status(404).json({message:"Material not found"})
    }
    material.title =title ?? material.title
    material.subject =subject ?? material.subject
    material.department =department ?? material.department
    material.semester =semester ?? material.semester
    
    if(req.file){
        const result = await uploadToCloudinary(req.file)
        material.file = result.secure_url
    }

    if(!material.createdBy){
        material.createdBy = material.uploadedBy || req.user._id
    }

    await material.save()
    await material.populate('uploadedBy','name')
    res.status(200).json(material)
}
 catch(error){
     res.status(500).json({message:error.message})
 }
}

export const deleteMaterial = async(req,res)=>{
  
    try{
    const {id} = req.params

    const deleted = await Material.findByIdAndDelete(id)
    if(!deleted){
         return res.status(404).json({message:"Material not found"})
    }
    res.status(200).json({message:"Material deleted successfully"})
    }

    catch(error){
         res.status(500).json({message:error.message})
    }
}