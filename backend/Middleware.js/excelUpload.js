import multer from 'multer'

const storage = multer.memoryStorage()

const excelUpload = multer({

    storage:storage
})

export default excelUpload