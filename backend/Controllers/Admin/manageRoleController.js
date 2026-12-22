import User from "../../Models/User.js";


export const getUsers = async(req,res)=>{

    try{
    const response = await User.find({ role: { $ne: "admin" } }).select("name registerNumber role")

     res.status(200).json(response)
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const updateRole = async(req,res)=>{

    try{

       const {id} = req.params
       const {role} = req.body

       if (!["student", "professor"].includes(role)) {
        return res.status(400).json({message:"Invalid role"})
       }

       const updatedUser = await User.findByIdAndUpdate(
        id,
        {role},
        {new:true, runValidators:true}
       )

       if (!updatedUser) {
        return res.status(404).json({message:"User not found"})
       }

       res.status(200).json({message:"Role Changed Successfully",
        role:updatedUser.role
       })

       

    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}