import { useState, useEffect } from 'react'

import AnnouncementContext from './AnnouncementContext'

import api from '../../Services/app'
import toast from 'react-hot-toast'
import { useContext } from 'react'
import AuthContext from '../AuthContext'




const AnnouncementProvider = ({children}) => {
    
   
    
     const[announcement,setAnnouncement] = useState([])
     const[myAnnouncement,setMyAnnouncement] = useState([])

     const {user} = useContext(AuthContext)

     console.log(user)
     

  const createAnnouncement = async(data,editId)=>{
   
    try{

      if(editId){

        if(user.role==="admin"){

        const updatedData =  await api.put(`/campus/announcement/admin/${editId}`,data)

          
        setAnnouncement((previous) =>
        previous.map((item) =>
        item._id === editId ? updatedData.data : item
      )
      );
        setMyAnnouncement((previous) =>
        previous.map((item) =>
       item._id === editId ? updatedData.data : item
      )
    )
        }

    else{

      const updatedData = await api.put(`/campus/announcement/${editId}`,data)

      setAnnouncement((previous) =>
        previous.map((item) =>
       item._id === editId ? updatedData.data : item
      )
      );
        setMyAnnouncement((previous) =>
        previous.map((item) =>
       item._id === editId ? updatedData.data : item
      )
    )
    }
            

        toast.success("Announcement updated successfully")

      

    }

    else{

    await api.post("campus/announcement",data)
         
   

      toast.success("Announcement created successfully")

       await getAnnouncement()
       await getMyAnnouncement()
      }
        
    }
    catch(error){
          
      console.error(error)
      throw error

    }
   
        
}

const getAnnouncement = async()=>{

     try{

          const response = await api.get("/campus/announcement")
            
          setAnnouncement(response.data)
     }
     catch(error){
         console.log(error)
     }
}

const getMyAnnouncement = async()=>{
    try {
      const response = await api.get("/campus/getMyAnnouncement")
      setMyAnnouncement(response.data)
    } catch (error) {
      console.log(error)
    }
}

// useEffect(()=>{

//   getAnnouncement(),
//   getMyAnnouncement()

// },[])

useEffect(() => {

    setMyAnnouncement([])

    if (!user?._id) return

    getAnnouncement()

    if (user.role === "professor") {
        getMyAnnouncement()
    }

}, [user?._id, user?.role])

 const deleteAnnouncement = async(id)=>{
  
  try{
  const confirmed = window.confirm("Are you sure want to delete?")

     if(!confirmed) return

     if(user?.role==="admin"){

       await api.delete(`/campus/announcement/admin/${id}`)

      await getAnnouncement()

     }
 else{
      await api.delete(`/campus/announcement/${id}`)

      await getAnnouncement()
      await getMyAnnouncement()
 }
 }
   catch(error){

      console.log(error)
   }
  }
      
  return (

    <AnnouncementContext.Provider  value={{
          getAnnouncement,
          announcement,
          deleteAnnouncement,
          createAnnouncement,
          myAnnouncement
    }}>
        {children}

        
    </AnnouncementContext.Provider>
     
  )
}

export default AnnouncementProvider