import express from 'express'
import {getStudentProfile,createStudentProfile , updateStudentProfile, getProfessorProfile, createProfessorProfile, updateProfessorProfile, getUser  } from '../Controllers/profileController.js'
import { authMiddleware } from '../Middleware.js/authMiddleware.js'

const route = express.Router()

//Student profile
route.get('/profile/loginUser',authMiddleware,getUser)
route.get('/profile/student',authMiddleware,getStudentProfile)
route.post('/profile/student',authMiddleware,createStudentProfile)
route.put('/profile/student',authMiddleware,updateStudentProfile)

//Professor profile
route.get('/profile/loginUser',authMiddleware,getUser)
route.get('/profile/professor',authMiddleware,getProfessorProfile)
route.post('/profile/professor',authMiddleware,createProfessorProfile)
route.put('/profile/professor',authMiddleware,updateProfessorProfile)

export default route