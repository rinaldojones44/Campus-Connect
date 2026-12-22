import express from 'express'
import { getMaterial ,postMaterial, updateMaterial, deleteMaterial , getMyMaterial } from '../Controllers/materialController.js'
import { authMiddleware , professor } from '../Middleware.js/authMiddleware.js'
import upload from '../Middleware.js/upload.js'

const route  = express.Router()

route.get('/material' ,authMiddleware, getMaterial)
route.post('/material',authMiddleware,professor,upload.single('file'),postMaterial)
route.put('/material/:id',authMiddleware,professor,upload.single('file'),updateMaterial)
route.delete('/material/:id',authMiddleware,professor,deleteMaterial)

route.get('/getMyMaterial',authMiddleware,professor,getMyMaterial)

export default route