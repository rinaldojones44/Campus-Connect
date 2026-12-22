import Student from "../../Models/Student.js";
import Professor from "../../Models/Professor.js";

export const getDepartMentStats = async(req,res)=>{

    try{
    const departmentStats = await Student.aggregate([

        {
            $match:{
              status:"Active"
            },
           
          
        },
        {
            $group:{
                _id:"$department",
                count:{$sum:1}
            }
        },

        {
              $project:{
                _id:0,
                department:"$_id",
                count:1
              }
        }
    ])

    
    res.status(200).json(departmentStats)
}
catch(error){
    res.status(500).json({message:error.message})
}
}
export const getStudentStatusStats = async(req,res)=>{

    try{
    const studentStats = await Student.aggregate([

        {
            $match:{
                status:{
                    $in:["Active","Discontinue","Graduated"]
                }
            },

          
        },
        {
            $group:{
                _id:"$status",
                count:{$sum:1}
            }
        },

        {
              $project:{
                _id:0,
                status:"$_id",
                count:1
              }
        }
    ])

    
    res.status(200).json(studentStats)
}
catch(error){
    res.status(500).json({message:error.message})
}
}


export const getBatchWiseStudents = async(req,res)=>{

    try{

       const batchWiseStudents = await  Student.aggregate([

          {
            $group:{

                _id:{$substrCP:["$batch",0,4]},
                count:{$sum:1}
            }
          },
          {

            $project:{
                _id:0,
                batch:"$_id",
                count:1
            }
          },

          {
            $sort:{
                fieldName:1
            }
          }
       ])

       res.status(200).json(batchWiseStudents)


    }
    catch(error){
        res.status(200).json({message:error.message})
    }
}