import express from 'express'
import { createStudent, getStudentData, studentDataUpload, updateData, updateStatus } from '../Controllers/Admin/AdminStudentController.js'
import { createProfessor, getProfessorData, professorDataUpload, updateProfessorData, updateProfessorStatus } from '../Controllers/Admin/AdminProfessorController.js'
import { getStudent , updateCourseStatus } from '../Controllers/Admin/manageCourseStatus.js'

import { authMiddleware, admin } from '../Middleware.js/authMiddleware.js'
import excelUpload from '../Middleware.js/excelUpload.js'
import upload from '../Middleware.js/upload.js'
import { createAnnouncement , deleteAnnouncement, updateAnnouncement } from '../Controllers/announcementContollers.js'
import { deleteEvent, updateEvent } from '../Controllers/eventController.js'
import { deleteMaterial, updateMaterial } from '../Controllers/materialController.js'

import { getUsers , updateRole } from '../Controllers/Admin/manageRoleController.js'
import { getBatchWiseStudents, getDepartMentStats,  getStudentStatusStats } from '../Controllers/Admin/HomePageControlller.js'

const route = express.Router()

//Student Data

route.get("/studentData" , authMiddleware,getStudentData)
route.post("/studentData", authMiddleware, admin, createStudent)
route.post("/studentData/dataUpload",authMiddleware,admin,excelUpload.single("file"),studentDataUpload)
route.put("/studentData/:id",authMiddleware,admin,updateData)
route.put('/studentData/status/:registerNumber',authMiddleware,admin,updateStatus)

//Professor Data 

route.get("/professorData" , authMiddleware,getProfessorData)
route.post("/professorData", authMiddleware, admin, createProfessor)
route.post("/professorData/dataUpload",authMiddleware,admin,excelUpload.single("file"),professorDataUpload)
route.put("/professorData/:id",authMiddleware,admin,updateProfessorData)
route.put("/professorData/status/:registerNumber",authMiddleware,admin,updateProfessorStatus)

//Manage roles
route.get('/users',authMiddleware,admin,getUsers)
route.put('/users/:id',authMiddleware,admin,updateRole)

//Manage Course Completion Status for Students
route.get('/course/status',authMiddleware,admin,getStudent)
route.put('/course/status' , authMiddleware,admin,updateCourseStatus)

//Admin home page
route.get('/stats/department',authMiddleware,admin,getDepartMentStats)
route.get('/student/batch/stats',authMiddleware,admin,getBatchWiseStudents)
route.get('/student/status/stats',authMiddleware,admin,getStudentStatusStats)

//Admin Manage Announcement
route.put('/announcement/admin/:id' ,authMiddleware, admin, upload.single('file'), updateAnnouncement)
route.delete('/announcement/admin/:id' ,authMiddleware, admin,  deleteAnnouncement)

//Admin Manage Event
route.put('/event/admin/:id', authMiddleware, admin, upload.single('image'), updateEvent)
route.delete('/event/admin/:id', authMiddleware, admin, deleteEvent)

//Admin Manage Study Material
route.put('/material/admin/:id', authMiddleware, admin, upload.single('file'), updateMaterial)
route.delete('/material/admin/:id', authMiddleware, admin, deleteMaterial)

export default route