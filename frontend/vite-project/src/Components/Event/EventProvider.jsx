import React, { useContext } from 'react'
import EventContext from './EventContext'
import api from '../../Services/app'
import { useState } from 'react'
import { useEffect } from 'react'
import toast from 'react-hot-toast'
import AuthContext from '../AuthContext'

const EventProvider = ({children}) => {

 
  //  const API_URL = "http://localhost:5000/api/campus/event"




  const [event,setEvent] = useState([])
  const[myEvent,setMyEvent] = useState([])

  const{user}=useContext(AuthContext)

  useEffect(()=>{
    getEvent()
    
  },[])

  const createEvent = async(data,editId)=>{


      
    try{
       
      if(editId){

        if(user?.role==="admin"){

          const updatedData = await api.put(`/campus/event/admin/${editId}`,data)

          setEvent((previous)=>previous.map((item)=>
            item._id===editId?updatedData.data:item
          ))
          setMyEvent((previous)=>previous.map((item)=>
            item._id===editId?updatedData.data:item
          ))
        }
        else{

          const updatedData = await api.put(`/campus/event/${editId}`,data)

          setEvent((previous)=>previous.map((item)=>
            item._id===editId?updatedData.data:item
          ))
          setMyEvent((previous)=>previous.map((item)=>
            item._id===editId?updatedData.data:item
          ))
        }

        toast.success("Event updated Successfully")

      }

      else{
       
      await api.post("/campus/event",
      data)

      toast.success("Event Created Successfully")
       
      await getEvent()
      await getMyEvent()
       
      }

    
    //  console.log(postData.data)
    }
    catch(error){

      console.log(error)
      throw error
    }
       
  }

  const getEvent = async() =>{

    try{

     const response=  await api.get("/campus/event")
     setEvent(response.data)

    }
    catch(error){
      console.log(error)
    }
  }

  const getMyEvent = async()=>{

    try{

          const response = await api.get("/campus/getMyEvent")
            
          setMyEvent(response.data)
     }
     catch(error){
         console.log(error)
     }


}

useEffect(() => {

    setMyEvent([])

    if (!user?._id) return

    getEvent()

    if (user.role === "professor") {
        getMyEvent()
    }

}, [user?._id, user?.role])



  const deleteEvent = async(id)=>{

    
   
    try{

    const confirmed = window.confirm("Are you sure want to delete")
    
    if(!confirmed) return

    if(user?.role==="admin"){

      await api.delete(`/campus/event/admin/${id}`)

      await getEvent()
    }
    else{
      await api.delete(`/campus/event/${id}`)

      await getEvent()
      await getMyEvent()
    }
  }
  catch(error){

    console.log(error)
  }
  }


  return (
    <div>
 
       <EventContext.Provider value={{
          event,
          createEvent,
          getEvent,
          deleteEvent,
          myEvent
       }}>

           {children}
       </EventContext.Provider>

    </div>
  )
}

export default EventProvider