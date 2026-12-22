import { getAnnouncement , createAnnouncement , updateAnnouncement, deleteAnnouncement, getOneAnnouncement, getMyAnnouncement } from "../Controllers/announcementContollers.js";

import { authMiddleware , professor } from "../Middleware.js/authMiddleware.js";

import express from 'express'
import upload from "../Middleware.js/upload.js";

const router = express.Router()

router.get('/announcement',getAnnouncement)
router.get('/announcement/:id',getOneAnnouncement)
router.post('/announcement' ,authMiddleware, professor, upload.single('file') , createAnnouncement)
router.put('/announcement/:id' ,authMiddleware, professor, upload.single('file'), updateAnnouncement)
router.delete('/announcement/:id',authMiddleware, professor,deleteAnnouncement)

router.get('/getMyAnnouncement',authMiddleware,professor,getMyAnnouncement)


export default router