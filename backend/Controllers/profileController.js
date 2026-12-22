import StudentProfile from "../Models/StudentProfile.js";
import ProfessorProfile from "../Models/ProfessorProfile.js";
import User from "../Models/User.js";

export const getStudentProfile = async(req,res)=>{

      try{
         
        const user = req.user

        const profile = await StudentProfile.findOne({
            user:user._id
        })

        res.status(200).json(profile)

      }
      catch(error){

        res.status(500).json({message:error.message})
      }
}

export const getUser = async(req,res)=>{

     try{
       
      
      const userData = await User.findById(req.user._id)

      res.status(200).json({
        name:userData.name,
        email:userData.email,
        department:userData.department,
        registerNumber:userData.registerNumber,
        batch:userData.batch,
        role:userData.role
      })

     }

      catch(error){

        res.status(500).json({message:error.message})
      }
     
}

export const getProfessorProfile = async(req,res)=>{

   try{

     const user = req.user

        const profile = await ProfessorProfile.findOne({user:user._id})

        if(!profile){
          return res.status(200).json(null)
        }

        res.status(200).json(profile)
  
   }
   catch(error){

      res.status(500).json({message:error.message})
   }
}
export const createStudentProfile = async(req,res)=>{

   try{

    const {name,email,department}=req.user

     const {registerNumber,batch,phoneNumber,dateOfBirth,bloodGroup,address}=req.body

     const response = await StudentProfile.create({
      user:req.user._id,
      name:name,
      email:email,
      department :department,
      batch,
      registerNumber,
      phoneNumber,
      dateOfBirth,
      bloodGroup,
      address

     })

     res.status(200).json(response)
    }
    catch(error){
      res.status(500).json({message:error.message})
    }
}

export const updateStudentProfile = async(req,res)=>{
  
  try{
    

       //update user 

      const {name,email,department,batch,bloodGroup,address,registerNumber,phoneNumber,dateOfBirth} = req.body

     await User.findByIdAndUpdate(req.user._id,
        {
          name,
          email,
          department,
          registerNumber
         
        },
      {new:true , runValidators:true}
      )
      
     const updateProfileData = await StudentProfile.findOneAndUpdate(
      {user:req.user._id},

      {
        name,
        email,
        department,
        batch,
        registerNumber,
        dateOfBirth,
        bloodGroup,
        phoneNumber,
        address

      },

      {new:true , runValidators:true}

     )

     res.status(200).json(updateProfileData)
     
  }
  catch(error){
    res.status(500).json({message:error.message})
  }

}


  
  

export const createProfessorProfile = async(req,res)=>{

      try{

        const{name,email,department,registerNumber} = req.user

        const{degreeQualification,phoneNumber,dateOfBirth,bloodGroup,address} = req.body

        const profile = await ProfessorProfile.create({
          user:req.user._id,
           name:name,
           email:email,
           department:department,
           
           degreeQualification,
           registerNumber,
           dateOfBirth,
           bloodGroup,
           phoneNumber,
           address
         })

         res.status(200).json(profile)

      }
    catch(error){
      res.status(500).json({message:error.message})
    }
}

export const updateProfessorProfile = async(req,res)=>{

  try{

     const {name,email,department,degreeQualification,registerNumber,phoneNumber,dateOfBirth,bloodGroup,address} = req.body

     await User.findByIdAndUpdate(req.user._id,{
        
        name,
        email,
        department,
        registerNumber
    })

    const updateData = await ProfessorProfile.findOneAndUpdate(
      {user:req.user._id},

      {
        name,
        email,
        department,
        
        degreeQualification,
        registerNumber,
        dateOfBirth,
        bloodGroup,
        phoneNumber,
        address

      },
    {new:true}
    )

    res.status(200).json(updateData)

  }

  catch(error){
      res.status(500).json({message:error.message})
    }
}



