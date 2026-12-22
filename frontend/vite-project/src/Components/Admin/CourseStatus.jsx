import React from 'react'
import { useContext , useState } from 'react'
import AdminContext from './AdminContext'
import toast from 'react-hot-toast'


const CourseStatus = () => {

    const {getStudents , courseStudents , updateCourseStatus,updateStudentCourseStatus} = useContext(AdminContext)

    const [department , setDepartment] = useState("")
    const[batch, setBatch] = useState("")

    const handleSubmit  = async(e)=>{

      try{

        e.preventDefault()

       await  getStudents(department,batch)

     

       

    }
    catch(error){

      console.log(error.message)
      
    }
  }

  
  const handleStatus = async(e)=>{

    try{
     e.preventDefault()

      await updateCourseStatus(courseStudents)

      toast.success("Status updated Successfully")

    }
    catch(error){
      console.log(error)
      toast.error(error.response?.data?.message || error.message || "Failed to update course status")
    }
  }

  

    
  return (
   <main className="min-h-full bg-[#FAF8F5]">
      <header className="px-4 pt-6 sm:px-6 lg:px-8">
        <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#64748B]">
          <span>Admin</span>
          <span aria-hidden="true">&gt;</span>
          <span className="text-[#701F32]">Course Status</span>
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">Course Status Update</h1>
        <p className="mt-1 text-sm text-[#64748B]">Manage course completion and student graduation.</p>
      </header>
      <section className="bg-[#FAF8F5] p-4 sm:p-6">
           <form onSubmit={handleSubmit} className="flex flex-col gap-3 rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5">
            <input
             value={department}
             onChange={(e)=>setDepartment(e.target.value)}
             placeholder='Department'
             className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] outline-none placeholder:text-[#64748B] focus:border-[#701F32] focus:ring-2 focus:ring-[#701F32]/15"
            />
            <input
              value={batch}
              onChange={(e)=>setBatch(e.target.value)}
              placeholder='Batch'
              className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] outline-none placeholder:text-[#64748B] focus:border-[#701F32] focus:ring-2 focus:ring-[#701F32]/15"
            />
            <button type='submit' className="shrink-0 rounded-md bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827]">
              Get Students Data
            </button>
           </form>
      </section>

      <aside className="mx-4 mb-5 flex gap-3 rounded-lg border border-[#C5A059]/40 bg-[#F7F0DF] p-4 sm:mx-6 lg:mx-8">
        <span className="text-lg font-semibold text-[#9A773A]" aria-hidden="true">i</span>
        <div>
          <h2 className="text-sm font-bold text-[#1E293B]">Automatic Graduation Rule</h2>
          <p className="mt-1 text-sm leading-6 text-[#64748B]">
            Eligible students marked Cleared will automatically become Graduated when changes are saved.
          </p>
        </div>
      </aside>

      <section className="bg-[#FAF8F5] p-4 sm:px-6 sm:pb-6">
        {courseStudents.length>0 ?
          <form onSubmit={handleStatus} className="overflow-hidden rounded-lg border border-[#E5E0D8] bg-white shadow-sm p-4">
            <table className='block w-full min-w-[760px] overflow-x-auto border-collapse text-left'>
              <thead className='bg-[#F7E9EC] text-[#701F32]'>
                <tr>
                  <th className='border-b border-[#E5E0D8] px-4 py-3 text-xs font-semibold uppercase tracking-wide'>Student Name</th>
                  <th className='border-b border-[#E5E0D8] px-4 py-3 text-xs font-semibold uppercase tracking-wide'>Department</th>
                  <th className='border-b border-[#E5E0D8] px-4 py-3 text-xs font-semibold uppercase tracking-wide'>Register Number</th>
                  <th className='border-b border-[#E5E0D8] px-4 py-3 text-xs font-semibold uppercase tracking-wide'>Course Completion Status</th>
                </tr>
              </thead>
              <tbody className='divide-y divide-[#E5E0D8] text-[#1E293B]'>
                {courseStudents.map((student)=>(
                   <tr key={student._id} className="transition-colors hover:bg-[#FAF8F5]">
                     <td className='px-4 py-3.5 text-sm font-medium'>{student.studentName}</td>
                     <td className='px-4 py-3.5 text-sm text-[#64748B]'>{student.department}</td>
                     <td className='px-4 py-3.5 text-sm text-[#64748B]'>{student.registerNumber}</td>
                     <td className='px-4 py-3.5'>
                      <label className='mr-2 inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E0D8] bg-white px-3 py-2 text-sm text-[#64748B] has-[:checked]:border-green-300 has-[:checked]:bg-green-50 has-[:checked]:text-green-800'>
                        <input
                          type='radio'
                          name={student._id}
                          checked={student.courseCompletionStatus === "Cleared"}
                          className='accent-green-600'
                          onChange={()=>updateStudentCourseStatus(student._id,"Cleared")}
                        />
                        Cleared
                      </label>
                      <label className='inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E5E0D8] bg-white px-3 py-2 text-sm text-[#64748B] has-[:checked]:border-red-300 has-[:checked]:bg-red-50 has-[:checked]:text-red-800'>
                        <input
                          type='radio'
                          name={student._id}
                          checked={student.courseCompletionStatus === "Arrear"}
                          className='accent-red-600'
                          onChange={()=>updateStudentCourseStatus(student._id,"Arrear")}
                        />
                        Arrear
                      </label>
                     </td>
                   </tr>
                ))}
              </tbody>
            </table>
            <button type="submit" className='mt-4 block rounded-md bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] sm:ml-auto'>
              Save Changes
            </button>
          </form>
          : "Please fill the form and  Get Students data"
        }
      </section>
   </main>
  )
}


export default CourseStatus