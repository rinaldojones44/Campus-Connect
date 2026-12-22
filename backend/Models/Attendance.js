import mongoose from 'mongoose'
import User from '../Models/User.js'

const attendanceSchema = new mongoose.Schema({


    
    department:{
        type:String,
        enum:["BBA","B.com","B.A Tamil","B.A .English","Bsc .Computer Science","Bsc .Chemistry","Bsc .Physics","Bsc .Zoology","Bsc .Maths","Bsc .Botany",
            "MBA","MCA","M.com","Msc .Computer Science","Msc .Chemistry","Msc .Physics","Msc .Zoology","Msc .Maths","Msc .Botany"],
        required:true
        
    },

    semester:{
        type:String,
        required:true
    },

    batch:{
        type:String,
        required:true
    },

    subject:{
        type:String,
       required:true
    },

    date:{
        type:String,
       
        required:true
    },
    
    classHours:{
        type:Number,
        default:1
    },

    records:[{
      
        registerNumber:{
            type:String,
            required:true
        },

        studentName: {
         type: String,
         required: true
                },

        status:{
            type:String,
            enum:['Present','Absent'],
            required:true
        }

    }

    ],
markedBy:{
    type:String,
    
}

}, {timeStamps:true})

attendanceSchema.index({ 'records.studentId': 1, semester: 1, date: -1 })
attendanceSchema.index({ department: 1, batch: 1, semester: 1, subject: 1, date: 1 })

const Attendance = mongoose.model('Attendance',attendanceSchema)

export default Attendance