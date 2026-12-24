import React, { useState, useEffect, useContext } from 'react'
import AdminContext from './AdminContext'
import AuthContext from '../AuthContext'
import api from '../../Services/app'
import toast from 'react-hot-toast'

const AdminProvider = ({children}) => {

    const [users,setUsers] = useState([])

    const[students,setStudents] = useState([])

    const [professors, setProfessors] = useState([])

    const [courseStudents , setCourseStudents] = useState([])

    const [departmentStats , setDepartmentStats] = useState([])
    const [studentStatusStats , setStudentStatusStats] = useState([])
    const [batchStudents , setBatchStudents] = useState([])

    const { user } = useContext(AuthContext)

    useEffect(()=>{
        if (!user?._id) {
            setStudents([])
            setProfessors([])
            setDepartmentStats([])
            setStudentStatusStats([])
            setBatchStudents([])
            return
        }

        getStudentsData()
        getProfessorsData()

        if (user.role === 'admin') {
            getDepartmentStats()
            getStudentStatusStats()
            getBatchWiseStudents()
        }
    },[user?._id, user?.role])

    //Manage roles
    const getUsers = async()=>{

      const response =   await api.get('/campus/users')

      
      setUsers(response.data)
    }

  //Update role api for users
    const updateRole = async(editId,role)=>{

       await api.put(`/campus/users/${editId}`,{role})

        setUsers((previous)=>previous.map((item)=>
            item._id === editId ? {...item, role} : item
        ))
    }

    // Fetch Student Data api

     const getStudentsData = async() =>{

      try{

         const response = await api.get('/campus/studentData')
         
         setStudents(response.data)

        //  console.log(students)
      }
      catch(error){
        console.log(error.message)
        console.log(error.stack)
      }
     }

     // Create Student api
     const createStudent = async(data) => {
        const response = await api.post('/campus/studentData', data)
        await getStudentsData()
        return response.data
     }

     //Student data update api
     const updateStudentData = async(editId,data)=>{

        try{

           const updateData = await api.put(`/campus/studentData/${editId}`,data)

           console.log(updateData.data)

           setStudents((prev)=>prev.map((item)=>
             item._id===editId ?updateData.data : item
           ))
          }
          catch(error){
            console.log(error.message)
          }
     }

     //Status update api
     const updateStatus = async(editStatus,status)=>{

      try{

        await api.put(`/campus/studentData/status/${editStatus}`,{status})

            setStudents((prev)=>prev.map((item)=>
                
              item.registerNumber === editStatus ? {...item,status} : item
            ))
          }
          catch(error){
            console.log(error.message)
            console.log(error.stack)
          }
     }

     // Fetch Professor Data 
     const getProfessorsData =async() => {
      try{
       const response = await api.get('/campus/professorData')
       setProfessors(response.data)

      
      }
      catch(error){
        console.log(error)
      }
    }

     // Create Professor api
     const createProfessor = async(data) => {
       const response = await api.post('/campus/professorData', data)
       await getProfessorsData()
       return response.data
     }
     

     // Professor data update api
     const updateProfessorData = async(editId,data) => {
       const response = await api.put(`/campus/professorData/${editId}`,data)
       setProfessors((previous) => previous.map((item) =>
         item._id === editId ? response.data : item
       ))
     }

     // Professor status update api
     const updateProfessorStatus = async(editStatus,status) => {
       const response = await api.put(`/campus/professorData/status/${editStatus}`,{status})
       setProfessors((previous) => previous.map((item) =>
         item.registerNumber === editStatus ? response.data : item
       ))
     }


     //Manage Course Status

     //Get Students

     const getStudents = async(department,batch)=>{

      try{
       const students =  await api.get('/campus/course/status',{
          params:{
            department,
            batch
          }
        })

        const updateStudents = students.data.map((student)=>({

          ...student,
          courseCompletionStatus:
          student.courseCompletionStatus==="Pending"? "Cleared" : student.courseCompletionStatus
        }))



        setCourseStudents(updateStudents)

        
      }
      catch(error){
        console.log(error.message)
        toast.error("Failed to Fetched Data")

      }
     }

     const updateCourseStatus = async(courseStudents)=>{

      try{

        await api.put('/campus/course/status',courseStudents)

        setStudents((prev)=>prev.map((student)=>{

         const matchedDocument = courseStudents.find(
         (item) => item.registerNumber === student.registerNumber
         )

         if(matchedDocument){
              
             return{
              ...student,
              courseCompletionStatus:matchedDocument.courseCompletionStatus
             }

         }
         return student
   })
  
      )

    }
    
      catch(error){
        console.log(error.message)
        throw error
      }
     }

  const updateStudentCourseStatus = async(id,status)=>{

    setCourseStudents((prev)=>prev.map((student)=>{

         if(student._id === id){
          return{
            ...student,
            courseCompletionStatus : status
          }
         }

         return student
    }))
  }

  //Department stats

  const getDepartmentStats = async()=>{
 
  try{
    const response = await api.get('/campus/stats/department')

    setDepartmentStats(response.data)
  }
  catch(error){
    console.log(error.message)
  }

    
  }

  const getStudentStatusStats = async()=>{

    try{

      const response = await api.get('/campus/student/status/stats')

      setStudentStatusStats(response.data)
    }
    catch(error){
      console.log(error)
    }
  }
  const getBatchWiseStudents = async()=>{

    try{

      const response = await api.get('/campus/student/batch/stats')

      setBatchStudents(response.data)
    }
    catch(error){
      console.log(error)
    }
  }

  



     
  return (

    <AdminContext.Provider value={{
      
      //Manage Roles
        getUsers,
        updateRole,
        users,

      //Student Data 
      getStudentsData,
      createStudent,
      updateStudentData,
      updateStatus,
      students,

      //Professor Data
      getProfessorsData,
      createProfessor,
      updateProfessorData,
      updateProfessorStatus,
      professors,

      //Manage Course Status
      getStudents,
      courseStudents,
      updateCourseStatus,
      updateStudentCourseStatus,

      //Department stats
      departmentStats,
      studentStatusStats,
      batchStudents
      
    
      
    }}>
         {children}

    </AdminContext.Provider>
    
  )
}

export default AdminProvider