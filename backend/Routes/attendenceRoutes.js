import express from 'express'
import { getStudentsByDepartment, createAttendance } from '../Controllers/attendenceController.js'
import { authMiddleware, professor } from '../Middleware.js/authMiddleware.js'
import {
  getAttendanceRecord,
  getSemesterWiseAttendance,
  
} from '../Controllers/studentAttendanceDashboard.js'

const route = express.Router()

// Professor mark attendance dashboard
route.get('/attendance/students', authMiddleware, professor, getStudentsByDepartment)
route.post('/attendance/students', authMiddleware, professor, createAttendance)

// Student Attendance Dashboard

route.get('/attendance/student/semester-wise', authMiddleware, getSemesterWiseAttendance)
route.get('/attendance/student/:semester', authMiddleware, getAttendanceRecord)

export default route
