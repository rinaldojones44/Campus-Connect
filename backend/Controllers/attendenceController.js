// import User from "../Models/User.js";
import Student from '../Models/Student.js'
import Attendance from '../Models/Attendance.js'

export const getStudentsByDepartment = async(req,res)=>{

    try{

        const {department , batch} = req.query

        const students = await Student.find({
           
            department,
            batch
        }).select(" studentName  registerNumber ")

        res.status(200).json(students)

    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}



export const createAttendance = async(req,res) =>{


 try{
    const {name,department,batch,subject,records,date,semester} =req.body

    const professorName = req.user.name

const utcDate = new Date();
const istTime = utcDate.toLocaleString("en-IN", { timeZone: "Asia/Kolkata" });
console.log(istTime); 


    const data = await Attendance.create({
        name,
        department,
        batch,
        subject,
        semester,
        classHours:1,
        date:istTime,
        records,
        markedBy:professorName

    })

    res.status(200).json(data)

    // console.log(data)

    
 }
 catch(error){

      res.status(500).json({message:error.message})

      console.log(error)

 } 
}