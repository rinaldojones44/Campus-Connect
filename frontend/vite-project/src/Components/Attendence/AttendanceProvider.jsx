import React from 'react'
import AttendanceContext from './AttendanceContext'
import api from '../../Services/app'

const AttendanceProvider = ({children}) => {



    const getStudents = async(department,batch)=>{

        try {
          const students = await api.get('/campus/attendance/students',{
            params:{
               department,
               batch
            }
          })

          return students.data
        } catch (error) {
          console.error(
            "Failed to get students:",
            error.response?.data || error.message
          )
          throw error
        }

        
    }

  const getAttendanceSummary = async(semester) => {
    try {
      const response = await api.get('/campus/attendance/student/summary', {
        params: semester ? { semester } : {},
      })

      return response.data
    } catch (error) {
      console.error(
        "Failed to get attendance summary:",
        error.response?.data || error.message
      )
      throw error
    }
  }

  const createAttendance = async(attendanceData) => {


   try{
    const response  = await api.post('/campus/attendance/students',attendanceData)
    console.log(response.data)
    return response.data
   }
   catch(error){
    console.error("Attendance submission failed:", error.response?.data || error.message)
    throw error
   }
  }
  return (
   <div>
          
          <AttendanceContext.Provider value={{
           
            getStudents,
            createAttendance,
            getAttendanceSummary
          }}>

            {children}
          </AttendanceContext.Provider>

   
    </div>
  )
}

export default AttendanceProvider