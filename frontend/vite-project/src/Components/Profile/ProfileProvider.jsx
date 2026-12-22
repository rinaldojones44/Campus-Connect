import React from 'react'
import api from '../../Services/app'
import ProfileContext from './ProfileContext'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const ProfileProvider = ({children}) => {

  const[loginDetails , setLoginDetails] = useState(null)

  const[profileData,setProfileData] = useState([])

  
  const navigate = useNavigate()

  

    const getUser = async()=>{

      try{

       const response = await api.get('campus/profile/loginUser')

       setLoginDetails(response.data)
       
      
      //  console.log(loginDetails)
      }

     catch(error){
         
      console.log(error.message)
     }

       
    }

  const createProfessorProfile = async(data,receivedData)=>{
 
    try{

      if(receivedData){
        
          const updateData = await api.put('/campus/profile/professor',data)

        setProfileData((prev)=>prev.map((item)=>(
         item.id === receivedData.id?updateData.data : item
        )))

        // console.log(updateData)

        toast.success("Profile Updated Successfully")
         
      }
     
      else{

       await api.post('/campus/profile/professor',data)

       toast.success("Profile Created Successfully")

      await getProfessorProfile()
    // console.log(response.data)
       }
  }

    catch(error){
         
      console.log(error.message)
      console.log("Status:", error.response?.status)
      console.log("Backend Response:", error.response?.data)
     }
    
  }

  const createStudentProfile = async(data,receivedData)=>{

     try{

      if(receivedData){
        
       const updateData = await api.put('/campus/profile/student',data)

        setProfileData((prev)=>prev.map((item)=>(
         item.id === receivedData.id?updateData.data : item
        )))

        // console.log(updateData)

        toast.success("Profile Updated Successfully")
         
      }
     
      else{

      const response= await api.post('/campus/profile/student',data)

       toast.success("Profile Created Successfully")

      await getProfessorProfile()
      console.log(response.data)
       }
  }

    catch(error){
         
      console.log(error.message)
      console.log("Status:", error.response?.status)
      console.log("Backend Response:", error.response?.data)
     }


  }

  const getProfessorProfile = async()=>{
 
    try{
    const response = await api.get('/campus/profile/professor')

    setProfileData(response.data? [response.data]:[])

  }

    catch(error){
      console.log(error.message)
      console.log("Status:", error.response?.status)
      console.log("Backend Response:", error.response?.data)
    }

    

  }

  const getStudentProfile = async()=>{

    try{
    const response = await api.get('/campus/profile/student')

    setProfileData(response.data? [response.data]:[])

  }

    catch(error){
      console.log(error.message)
      console.log("Status:", error.response?.status)
      console.log("Backend Response:", error.response?.data)
    }


  }


  const passwordChange = async(data)=>{

    try{

      const response = await api.put('/campus/password-change',data)

      navigate('/login')

      toast.success("Password Changed Successfully")

      console.log(response.data)

    }

     catch(error){
      console.log(error.message)
      console.log("Status:", error.response?.status)
      console.log("Backend Response:", error.response?.data)
      throw error
    }

  
  }

  const forgotPasswordReset = async(data)=>{

    try{

      const response = await api.put('/campus/forgot-password/reset',data)

      navigate('/login')

      toast.success("Password Changed Successfully")

      return response.data

    }

     catch(error){
      console.log(error.message)
      toast.error(error.response?.data?.message || "Unable to change password")
      throw error
     }

  }

  

  return (
    <div>

      <ProfileContext.Provider value={{
        loginDetails,
        getUser,
        createProfessorProfile,
        getProfessorProfile,

        createStudentProfile,
        getStudentProfile,
        profileData,

        passwordChange,
        forgotPasswordReset
      }}>

        {children}
      </ProfileContext.Provider>
    </div>
  )
}

export default ProfileProvider