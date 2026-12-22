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




