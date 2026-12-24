import Student from "../../Models/Student.js";
import ExcelJS from "exceljs";
import User from "../../Models/User.js";



export const getStudentData = async(req,res)=>{

    try{

        const response =  await Student.find()

        res.status(200).json(response)
  
        
        
     }

    catch(error){
        res.status(500).json({message:error.message})

       console.error(error.stack)
    }
}

export const studentDataUpload = async(req,res)=>{

      try{

        if(!req.file){

           return  res.status(400).json({message:"Please Upload a file"})
        }

        // console.log(req.file.buffer)

        const workbook = new ExcelJS.Workbook();

    //    console.log("Workbook created")

        await workbook.xlsx.load(req.file.buffer);

        // console.log("Workbook loaded")

       const worksheet = workbook.worksheets[0]


    //    console.log(worksheet.name)
    //    console.log(worksheet.rowCount)

    // console.log(worksheet.Row.cells)

       const studentData = []

       const invalidRows = []

       const duplicate = []

       const invalidPhoneNumber = []

     
       worksheet.eachRow((row,rowNumber)=>{


       
        if(rowNumber===1){

            return
          }
          
          const studentName = row.getCell(1).value
          const department = row.getCell(2).value
          const registerNumber = row.getCell(3).value
          const batch = row.getCell(4).value
          const phoneNumber = row.getCell(5).value
          const address = row.getCell(6).value
            
          const invalidFields = !studentName || !department || !registerNumber || !batch ||!phoneNumber || !address

          if(invalidFields){

            invalidRows.push(rowNumber)
          }

          
        
       

          


         const isDuplicate = studentData.some(student => student.registerNumber === registerNumber && student.phoneNumber === phoneNumber)

         

         if(isDuplicate){
               
            duplicate.push(rowNumber)
         }

         const invalidPhoneNumber = String(phoneNumber).length!==10

         if(invalidPhoneNumber){

             invalidPhoneNumber.push(rowNumber)
         }

        

         if (invalidRows.length > 0 || duplicate.length > 0) {

                console.log("Empty fields", invalidRows)
                console.log("Duplicate register Number:",duplicate),
                console.log("Wrong phone Number:",invalidPhoneNumber),
                console.log("Check excel file")
               
               return res.status(400).json({
               message: "Excel validation failed",
             invalidRows,
             duplicate,
             invalidPhoneNumber
            });
         }
          


          const data = {
           studentName,
           department,
           registerNumber,
           batch,
           phoneNumber,
           address
          }

          studentData.push(data)
          
        })

        await Student.insertMany(studentData)
        
        

      return res.status(200).json({message:"File upload successfully"})

      }
      catch(error){

        res.status(500).json({message:error.message})

        console.error(error.stack)

      }
}

export const updateData = async(req,res)=>{
 
     try{
       const{studentName , department , registerNumber , phoneNumber , address} = req.body

       const {id} = req.params

       const updateStudentData =  await Student.findByIdAndUpdate(id,{
        
        studentName,
        department,
        registerNumber,
        phoneNumber,
        address,
        message:"Updated Successfully",
       },
        {new:true , runValidators: true}
       )

       res.status(200).json(updateStudentData)


}
catch(error){
  res.status(500).json({message:error.message})
}

}

export const updateStatus = async(req,res)=>{

  try{

    const {registerNumber} = req.params

    const {status} =  req.body

    await Student.findOneAndUpdate(
      {registerNumber},
      {status},
      {new:true , runValidators:true}
    )
    await User.findOneAndUpdate(
      {registerNumber},
      {status}
    )



    res.status(200).json({message:"Status Updated Successfully"})

  }
  catch(error){
    res.status(500).json({message:error.message})
  }
}

export const createStudent = async(req,res)=>{
  const {studentName, registerNumber, department, batch, phoneNumber, address} = req.body

  if (![studentName, registerNumber, department, batch, phoneNumber, address].every(
    (value) => typeof value === "string" && value.trim()
  )) {
    return res.status(400).json({
      message: "Student name, register number, department, batch, phone number and address are required"
    })
  }

  const trimmedStudentName = studentName.trim()
  const trimmedRegisterNumber = registerNumber.trim()
  const trimmedDepartment = department.trim()
  const trimmedBatch = batch.trim()
  const trimmedPhoneNumber = phoneNumber.trim()
  const trimmedAddress = address.trim()

  const validDepartments = User.schema.path("department")?.enumValues || []
  if (validDepartments.length > 0 && !validDepartments.includes(trimmedDepartment)) {
    return res.status(400).json({message: "Invalid department selected"})
  }

  const batchMatch = /^(\d{4})-(\d{4})$/.exec(trimmedBatch)
  if (!batchMatch || Number(batchMatch[2]) <= Number(batchMatch[1])) {
    return res.status(400).json({message: "Batch must be in YYYY-YYYY format (e.g., 2023-2026)"})
  }

  if (!/^[6-9]\d{9}$/.test(trimmedPhoneNumber)) {
    return res.status(400).json({message: "Phone number must be a valid 10-digit Indian mobile number"})
  }

  try{
    const existingStudent = await Student.findOne({registerNumber: trimmedRegisterNumber})
    if (existingStudent) {
      return res.status(409).json({message: "Register number already exists"})
    }

    const existingPhone = await Student.findOne({phoneNumber: trimmedPhoneNumber})
    if (existingPhone) {
      return res.status(409).json({message: "Phone number already exists"})
    }

    const newStudent = await Student.create({
      studentName: trimmedStudentName,
      registerNumber: trimmedRegisterNumber,
      department: trimmedDepartment,
      batch: trimmedBatch,
      phoneNumber: trimmedPhoneNumber,
      address: trimmedAddress
    })

    return res.status(201).json(newStudent)
  }
  catch(error){
    if (error.code === 11000) {
      if (error.keyPattern?.phoneNumber) {
        return res.status(409).json({message: "Phone number already exists"})
      }
      return res.status(409).json({message: "Register number already exists"})
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({message: error.message})
    }
    console.error(error.stack)
    return res.status(500).json({message: "Failed to create student"})
  }
}




