import Attendance from "../Models/Attendance.js";

export const getAttendanceRecord = async(req,res)=>{

  try {
    const { semester } = req.params
    const registerNumber = req.user.registerNumber

    console.log(registerNumber)

    const attendanceRecord = await Attendance.find({
      semester,
      "records.registerNumber": registerNumber
    })

    const studentAttendance = attendanceRecord.map((attendance) => {
      const record = attendance.records.find(
        (item) => item.registerNumber === registerNumber
      )

      return {
        _id: attendance._id,
        subject: attendance.subject,
        date: attendance.date,
        classHours: attendance.classHours,
        studentName: record?.studentName,
        status: record?.status
      }
    })

   

    let totalPresentHours = 0
    let totalAbsentHours = 0

    studentAttendance.forEach((item) => {
      if (item.status === "Present") {
        totalPresentHours += item.classHours
      } else if (item.status === "Absent") {
        totalAbsentHours += item.classHours
      }
    })

    const totalConductedHours = totalPresentHours + totalAbsentHours

    const attendancePercentage = totalConductedHours>0
    ?(totalPresentHours/totalConductedHours*100)
    :null
    // console.log("Present Hours:",totalPresentHours)
    // console.log("Absent Hours:",totalAbsentHours)
    // console.log("Conducted Hours:",totalConductedHours)

    // console.log("Attendance Percentage of semester 1:",attendancePercentage ,"%")

     return res.status(200).json(studentAttendance)

    
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getSemesterWiseAttendance = async(req, res) => {
  try {
    const registerNumber = req.user.registerNumber

    const semesterAttendance = await Attendance.aggregate([
      // Limit the documents to attendance that includes the authenticated user.
      {
        $match: {
          "records.registerNumber": registerNumber
        }
      },
      // Work with each student's attendance entry, then exclude other students.
      {
        $unwind: "$records"
      },
      {
        $match: {
          "records.registerNumber": registerNumber
        }
      },
      // Sum the recorded class hours separately for present and absent entries.
      {
        $group: {
          _id: "$semester",
          totalPresentHours: {
            $sum: {
              $cond: [
                { $eq: ["$records.status", "Present"] },
                { $ifNull: ["$classHours", 0] },
                0
              ]
            }
          },
          totalAbsentHours: {
            $sum: {
              $cond: [
                { $eq: ["$records.status", "Absent"] },
                { $ifNull: ["$classHours", 0] },
                0
              ]
            }
          },
          totalConductedHours: {
            $sum: {
              $cond: [
                { $in: ["$records.status", ["Present", "Absent"]] },
                { $ifNull: ["$classHours", 0] },
                0
              ]
            }
          }
        }
      },
      // Calculate a nullable, rounded percentage and a numeric semester sort key.
      {
        $project: {
          _id: 0,
          semester: "$_id",
          semesterOrder: {
            $convert: {
              input: "$_id",
              to: "int",
              onError: 0,
              onNull: 0
            }
          },
          totalPresentHours: 1,
          totalAbsentHours: 1,
          totalConductedHours: 1,
          percentage: {
            $cond: [
              { $gt: ["$totalConductedHours", 0] },
              {
                $round: [
                  {
                    $multiply: [
                      { $divide: ["$totalPresentHours", "$totalConductedHours"] },
                      100
                    ]
                  },
                  2
                ]
              },
              null
            ]
          }
        }
      },
      {
        $sort: {
          semesterOrder: 1
        }
      },
      // Return only the fields required by the chart.
      {
        $project: {
          _id: 0,
          semester: 1,
          totalPresentHours: 1,
          totalAbsentHours: 1,
          totalConductedHours: 1,
          percentage: 1
        }
      }
    ])

    return res.status(200).json(semesterAttendance)
  } catch (error) {
    return res.status(500).json({ message: error.message })
  }
}

export const getAttendanceDashboard = async(req,res)=>{

  try{

    const registerNumber = req.user.registerNumber

    const attendanceRecord =  await Attendance.aggregate([

      {
        $match:{
          "records.registerNumber":registerNumber
        }
      },

      {
        $unwind:"$records"
      },

        {
        $match:{
          "records.registerNumber":registerNumber
        }
      }


    ])

    console.log(attendanceRecord)

   

  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}

