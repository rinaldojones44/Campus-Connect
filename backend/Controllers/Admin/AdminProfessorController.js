import Professor from "../../Models/Professor.js";
import User from "../../Models/User.js";
import ExcelJS from "exceljs";





export const getProfessorData = async(req,res)=>{

    try{

        const response =  await Professor.find()

        res.status(200).json(response)

        
     }

    catch(error){
        res.status(500).json({message:error.message})

       console.error(error.stack)
    }
}

export const updateProfessorData = async(req,res)=>{
    const {id} = req.params
    const {professorName, department, registerNumber, phoneNumber, address} = req.body

    if (![professorName, department, registerNumber, phoneNumber, address].every(
        (value) => typeof value === "string" && value.trim()
    )) {
        return res.status(400).json({message:"Professor name, department, register number, phone number and address are required"})
    }

    if (!/^\d{10}$/.test(phoneNumber.trim())) {
        return res.status(400).json({message:"Phone number must contain exactly 10 digits"})
    }

    try{
        const professor = await Professor.findByIdAndUpdate(
            id,
            {
                professorName: professorName.trim(),
                department: department.trim(),
                registerNumber: registerNumber.trim(),
                phoneNumber: phoneNumber.trim(),
                address: address.trim()
            },
            {new:true, runValidators:true}
        )

        if (!professor) {
            return res.status(404).json({message:"Professor not found"})
        }

        return res.status(200).json(professor)
    }
    catch(error){
        if (error.code === 11000) {
            return res.status(409).json({message:"Register number or phone number already exists"})
        }
        if (error.name === "CastError" || error.name === "ValidationError") {
            return res.status(400).json({message:error.message})
        }
        console.error(error.stack)
        return res.status(500).json({message:"Failed to update professor data"})
    }
}

export const updateProfessorStatus = async(req,res)=>{
    const {registerNumber} = req.params
    const {status} = req.body

    if (!["Active", "Resigned"].includes(status)) {
        return res.status(400).json({message:"Status must be Active or Resigned"})
    }

    try{
        await Professor.findOneAndUpdate(
           {registerNumber},
           {status},
           {new:true , runValidators:true}
        )

       

        const updateUser =  await User.findOneAndUpdate(
            {registerNumber},
            {status},
            {new:true, runValidators:true}
        )

        
        console.log(updateUser)

        // if (!user) {
        //     return res.status(404).json({message:"Professor user not found"})
        // }

        return res.status(200).json({message:"Status Updated Successfully"})
        
    }
    catch(error){
        if (error.name === "CastError" || error.name === "ValidationError") {
            return res.status(400).json({message:error.message})
        }
        console.error(error.stack)
        return res.status(500).json({message:"Failed to update professor status"})
    }
}

export const professorDataUpload = async(req,res)=>{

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

       const professorData = []

       const invalidRows = []

       const duplicate = []

       const invalidPhoneNumber = []

     
       worksheet.eachRow((row,rowNumber)=>{


       
        if(rowNumber===1){

            return
          }
          
          const professorName = row.getCell(1).value
          const department = row.getCell(2).value
          const registerNumber = row.getCell(3).value
          const degree = row.getCell(4).value
          const phoneNumber = row.getCell(5).value
          const address = row.getCell(6).value
            
          const invalidFields = !professorName || !department || !registerNumber || !degree ||!phoneNumber || !address

          if(invalidFields){

            invalidRows.push(rowNumber)
          }
        
       
        const isDuplicate = professorData.some(professor => professor.registerNumber === registerNumber || professor.phoneNumber===phoneNumber)

         

         if(isDuplicate){
               
            duplicate.push(rowNumber)
         }

         const invalidPhoneNumber = String(phoneNumber).length!==10

         if(invalidPhoneNumber){

             invalidPhoneNumber.push(rowNumber)
         }


        const data = {
           professorName,
           department,
           registerNumber,
           degree,
           phoneNumber,
           address
          }

          professorData.push(data)
          
        })

    if (invalidRows.length > 0 || duplicate.length > 0) {

    console.log("Empty fields", invalidRows)
    console.log("Duplicate register Number:",duplicate)
    console.log("Check excel file")
   
    return res.status(400).json({
        message: "Excel validation failed",
        invalidRows,
        duplicate,
        invalidPhoneNumber
    });

    
  }

   
  
    await Professor.insertMany(professorData)

    console.log("Data saved in mongodb")
  
   return res.status(200).json({message:"File upload successfully"})

      }
      catch(error){

        res.status(500).json({message:error.message})

        console.error(error.stack)

      }
}

export const createProfessor = async(req,res)=>{
  const {professorName, registerNumber, department, degree, phoneNumber, address} = req.body

  if (![professorName, registerNumber, department, degree, phoneNumber, address].every(
    (value) => typeof value === "string" && value.trim()
  )) {
    return res.status(400).json({
      message: "Professor name, register number, department, degree, phone number and address are required"
    })
  }

  const trimmedProfessorName = professorName.trim()
  const trimmedRegisterNumber = registerNumber.trim()
  const trimmedDepartment = department.trim()
  const trimmedDegree = degree.trim()
  const trimmedPhoneNumber = phoneNumber.trim()
  const trimmedAddress = address.trim()

  const validDepartments = User.schema.path("department")?.enumValues || []
  if (validDepartments.length > 0 && !validDepartments.includes(trimmedDepartment)) {
    return res.status(400).json({message: "Invalid department selected"})
  }

  if (!/^[6-9]\d{9}$/.test(trimmedPhoneNumber)) {
    return res.status(400).json({message: "Phone number must be a valid 10-digit Indian mobile number"})
  }

  try{
    const existingProfessor = await Professor.findOne({registerNumber: trimmedRegisterNumber})
    if (existingProfessor) {
      return res.status(409).json({message: "Register number already exists"})
    }

    const existingPhone = await Professor.findOne({phoneNumber: trimmedPhoneNumber})
    if (existingPhone) {
      return res.status(409).json({message: "Phone number already exists"})
    }

    const newProfessor = await Professor.create({
      professorName: trimmedProfessorName,
      registerNumber: trimmedRegisterNumber,
      department: trimmedDepartment,
      degree: trimmedDegree,
      phoneNumber: trimmedPhoneNumber,
      address: trimmedAddress
    })

    return res.status(201).json(newProfessor)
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
    return res.status(500).json({message: "Failed to create professor"})
  }
}



