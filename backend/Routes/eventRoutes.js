import express from 'express'

import { createEvent ,getEvent , updateEvent , deleteEvent, getMyEvent } from '../Controllers/eventController.js'

import { authMiddleware, professor } from '../Middleware.js/authMiddleware.js'

import upload from '../Middleware.js/upload.js'

const router = express.Router()

router.post("/event",authMiddleware,professor,upload.single('image'),createEvent)
router.get("/event" , getEvent)
router.delete("/event/:id",authMiddleware,professor, deleteEvent)

router.put('/event/:id' ,authMiddleware, professor, upload.single('image'), updateEvent)

router.get('/getMyEvent',authMiddleware,professor,getMyEvent)


export default router

