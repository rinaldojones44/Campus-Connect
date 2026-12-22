import MaterialContext from './MaterialContext'
import api from '../../Services/app'
import { useContext, useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import AuthContext from '../AuthContext'


const MaterialProvider = ({children}) => {

  const [material , setMaterial] = useState([])
  const [myMaterial , setMyMaterial] = useState([])

  const {user} = useContext(AuthContext)

  useEffect(()=>{
    setMyMaterial([])

    if(!user?._id) return

    getMaterials()

    if(user.role === "professor"){
      getMyMaterial()
    }
  },[user?._id, user?.role])

  // console.log(material)

  const createMaterial = async(data,editId) => {
    try {
           
      if(editId){

        if(user?.role==="admin"){
          const update = await api.put(`/campus/material/admin/${editId}`,data)

          setMaterial((previousMaterial)=>previousMaterial.map((item)=>{
               return item._id === editId?update.data:item
          }))
          setMyMaterial((previousMaterial)=>previousMaterial.map((item)=>{
               return item._id === editId?update.data:item
          }))
        }
        else{
          const update = await api.put(`/campus/material/${editId}`,data)

          setMaterial((previousMaterial)=>previousMaterial.map((item)=>{
               return item._id === editId?update.data:item
          }))
          setMyMaterial((previousMaterial)=>previousMaterial.map((item)=>{
               return item._id === editId?update.data:item
          }))
        }

        toast.success("Material updated successfully")
      }
    else{
     await api.post("/campus/material", data)
     toast.success("Material uploaded successfully")
     await getMaterials()
     await getMyMaterial()

    }

      
    } catch(error) {
      console.error("upload error:",error.response?.data||error.message)
      throw error
    }
  }


  const getMaterials = async()=>{
        
     try{
       const response = await api.get("/campus/material")

       setMaterial(response.data)
      //  console.log(material)
      }
      catch(error){
        console.log(error.message)
      }
  }

  const getMyMaterial = async()=>{
  
      try{
  
            const response = await api.get("/campus/getMyMaterial")
              
            setMyMaterial(response.data)
       }
       catch(error){
           console.log(error)
       }
  
  
  }

  const deleteMaterial = async(id)=>{

        try{
          const confirm = window.confirm("Are you sure want to delete")
           
          if(!confirm) return

          if(user?.role==="admin"){
            await api.delete(`/campus/material/admin/${id}`)
            await getMaterials()
          }
          else{
            await api.delete(`/campus/material/${id}`)
            await getMaterials()
            await getMyMaterial()
          }
           toast.success("Material deleted successfully")

        }
  catch(error){
    console.log(error)
  }

  }

  
 

  return (
    <MaterialContext.Provider value={{
      createMaterial,
      deleteMaterial,
      getMyMaterial,
      material,
      myMaterial
    }}>
      {children}
    </MaterialContext.Provider>
  )
}

export default MaterialProvider