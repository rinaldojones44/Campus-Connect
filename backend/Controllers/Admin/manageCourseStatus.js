import Student from "../../Models/Student.js";


export const getStudent = async(req,res)=>{

    try{

        const {department,batch} = req.query

        
        const students = await Student.find({
            department,
            batch
        }).select("studentName department registerNumber courseCompletionStatus status")

     res.status(200).json(students)

    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}

export const updateCourseStatus = async(req,res)=>{

    try{

       const students = req.body

       const operations = students.map((student)=>({
          
        updateOne:{

            filter:{

                registerNumber : student.registerNumber

            },
            update:{

               $set:{ 

                courseCompletionStatus : student.courseCompletionStatus,

                ...(student.courseCompletionStatus==="Cleared" 
                    ?{status : "Graduated"} : {status:"Active"}
                )
                
               }
            }
        }
       }))

      const result =  await Student.bulkWrite(operations)

       res.status(200).json(result)

       

      
    }
    catch(error){
        res.status(500).json({message:error.message})
    }
}