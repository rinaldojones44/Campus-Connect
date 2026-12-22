import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import AttendanceContext from './AttendanceContext'
import toast from 'react-hot-toast'
import { showWarningToast } from '../../utils/toastNotifications'
import {
  BookOpen,
  CalendarDays,
  Check,
  ClipboardCheck,
  ClipboardList,
  GraduationCap,
  Users,
  X,
} from 'lucide-react'

const Attendance = () => {

    const {getStudents,createAttendance} = useContext(AttendanceContext)

    const[department,setDepartment] = useState("")
    const[batch,setBatch] = useState("")
   
    
    const[semester,setSemester] = useState("")
    const[students,setStudents] = useState([])
    const[attendance,setAttendance] = useState([])
    const[subject,setSubject]=useState("")


    // useEffect(()=>{
    //   console.log("Students Data:",students)
    // },[students])

    // useEffect(()=>{

    //   console.log("Attendance Data:",attendance)
    // },[attendance])

    
    const handleSubmit = async(e)=>{

        e.preventDefault()

        if (!department || department === "Select the department" ||
            !batch || !subject || !semester || semester === "Select the semester") {
          showWarningToast("Please fill department, batch, subject, and semester")
          return
        }

        try {
          const data = await getStudents(department,batch)

          setStudents(data)

          
          setAttendance(data.map((student)=>({
            registerNumber:student.registerNumber,
            studentName:student.studentName,
            status:null
          })))

        
        } catch (error) {
          toast.error(error.response?.data?.message || error.message || "Failed to load students")
        }

 }

 const handleAttendance = (registerNumber,status)=>{

     setAttendance((prev)=>(
      prev.map((record)=>(
        record.registerNumber === registerNumber
        ?{...record,status}
        :record
      ))
     ))
 }

 const handleAttendanceSubmit = async(e)=>{
   
  e.preventDefault()

  const incompleteAttendance = attendance.length === 0 ||
    attendance.some((record)=>record.status === null)

  if (incompleteAttendance) {
    showWarningToast('Please mark attendance for every student')
    return
  }

  const data = {
    department,
    batch,
    semester,
    subject,
    records:attendance,
   
}

  try {
    await createAttendance(data)
    toast.success("Attendance Submitted")
    restForm()
  } catch (error) {
    toast.error(error.response?.data?.message || error.message || "Failed to submit attendance")
  }
 
}

const restForm = ()=>{

  setDepartment("")
  setBatch("")
  setSubject("")
  setSemester("")
  
}
  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#252525] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
            <ClipboardCheck size={23} strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">Mark Attendance</h1>
            <p className="mt-1 text-sm text-[#6B7280] sm:text-base">Record and manage classroom attendance.</p>
          </div>
        </header>

        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 border-b border-[#E5E0D8] pb-4">
            <h2 className="text-xl font-semibold text-[#252525]">Class Selection</h2>
            <p className="mt-1 text-sm text-[#6B7280]">Select the class details to retrieve student records.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="attendance-department" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <GraduationCap size={16} className="text-[#701F32]" aria-hidden="true" /> Department
                </label>
                <select
                  id="attendance-department"
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  value={department}
                  onChange={(e)=>setDepartment(e.target.value)}
                >
                  <option value="">Select the department</option>
                  <option>B.com</option>
                  <option>BBA</option>
                  <option>BCA</option>
                  <option>B.A Tamil</option>
                  <option>B.A .English</option>
                  <option>Bsc .Computer Science</option>
                  <option>Bsc .Maths</option>
                  <option>Bsc .Physics</option>
                  <option>Bsc .Chemistry</option>
                  <option>Bsc .Zoology</option>
                  <option>Bsc .Botany </option>
                  <option>MCA</option>
                  <option>MBA</option>
                  <option>M.A .Tamil</option>
                  <option>M.A .English</option>
                  <option>M.com</option>
                  <option>Msc .Computer Science</option>
                  <option>Msc .Maths</option>
                  <option>Msc .Botany</option>
                  <option>Msc .Chemistry</option>
                  <option>Msc .Zoology</option>
                  <option>Msc .Physics</option>
                </select>
              </div>

              <div>
                <label htmlFor="attendance-batch" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <Users size={16} className="text-[#701F32]" aria-hidden="true" /> Batch
                </label>
                <input
                  id="attendance-batch"
                  value={batch}
                  onChange={(e)=>setBatch(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  placeholder="Enter batch"
                />
              </div>

              <div>
                <label htmlFor="attendance-subject" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <BookOpen size={16} className="text-[#701F32]" aria-hidden="true" /> Subject
                </label>
                <input
                  id="attendance-subject"
                  placeholder="Enter subject"
                  type="text"
                  value={subject}
                  onChange={(e)=>setSubject(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                />
              </div>

              <div>
                <label htmlFor="attendance-semester" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <CalendarDays size={16} className="text-[#701F32]" aria-hidden="true" /> Semester
                </label>
                <select
                  id="attendance-semester"
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  value={semester}
                  onChange={(e)=>setSemester(e.target.value)}
                >
                  <option value="">Select the semester</option>
                  <option>1</option>
                  <option>2</option>
                  <option>3</option>
                  <option>4</option>
                  <option>5</option>
                  <option>6</option>
                  <option>7</option>
                  <option>8</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#E5E0D8] pt-5">
              <button
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#701F32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                <Users size={16} aria-hidden="true" />
                Load Students
              </button>
            </div>
          </form>
        </section>

        <section>
          {students.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E5E0D8] bg-white px-6 py-10 text-center shadow-sm">
              <span className="mx-auto grid size-12 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
                <ClipboardList size={23} aria-hidden="true" />
              </span>
              <h2 className="mt-4 text-base font-semibold text-[#252525]">Select a class to get started</h2>
              <p className="mt-1 text-sm text-[#6B7280]">Complete the class details above to mark student attendance.</p>
            </div>
          ) : (
            <form onSubmit={handleAttendanceSubmit} className="space-y-6">
              <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-6">
                <h2 className="text-lg font-semibold text-[#252525]">Selected Class</h2>
                <div className="mt-4 grid gap-4 border-t border-[#E5E0D8] pt-4 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="flex items-start gap-2.5">
                    <GraduationCap size={17} className="mt-0.5 shrink-0 text-[#701F32]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">Department</p>
                      <p className="mt-0.5 break-words text-sm font-medium text-[#252525]">{department}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Users size={17} className="mt-0.5 shrink-0 text-[#701F32]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">Batch</p>
                      <p className="mt-0.5 break-words text-sm font-medium text-[#252525]">{batch}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <BookOpen size={17} className="mt-0.5 shrink-0 text-[#701F32]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">Subject</p>
                      <p className="mt-0.5 break-words text-sm font-medium text-[#252525]">{subject}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <CalendarDays size={17} className="mt-0.5 shrink-0 text-[#701F32]" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-xs text-[#6B7280]">Semester</p>
                      <p className="mt-0.5 break-words text-sm font-medium text-[#252525]">{semester}</p>
                    </div>
                  </div>
                </div>
              </section>

              <section className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E0D8] px-5 py-4 sm:px-6">
                  <div>
                    <h2 className="text-lg font-semibold text-[#252525]">Student Attendance</h2>
                    <p className="mt-1 text-sm text-[#6B7280]">Mark each student as present or absent.</p>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] border-collapse text-left">
                    <thead className="bg-[#F8F7F4] text-sm text-[#4B5563]">
                      <tr>
                        <th scope="col" className="px-5 py-3 font-semibold sm:px-6">Student name</th>
                        <th scope="col" className="px-5 py-3 font-semibold sm:px-6">Register number</th>
                        <th scope="col" className="px-5 py-3 text-center font-semibold sm:px-6">Present</th>
                        <th scope="col" className="px-5 py-3 text-center font-semibold sm:px-6">Absent</th>
                      </tr>
                    </thead>

                    <tbody>
                      {students.map((student)=>{
                        const currentRecord = attendance.find(
                          (record)=>record.registerNumber === student.registerNumber)

                        return (
                          <tr key={student._id} className="border-t border-[#E5E0D8] transition-colors hover:bg-[#FBFAF8]">
                            <td className="px-5 py-4 text-sm font-medium text-[#252525] sm:px-6">{student.studentName}</td>
                            <td className="px-5 py-4 text-sm text-[#6B7280] sm:px-6">{student.registerNumber}</td>

                            <td className="px-5 py-3 text-center sm:px-6">
                              <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-[#15803D]/20 ${
                                currentRecord?.status === 'Present'
                                  ? 'border-[#86EFAC] bg-[#DCFCE7] text-[#15803D]'
                                  : 'border-[#E5E0D8] bg-white text-[#6B7280] hover:bg-[#F8F7F4]'
                              }`}>
                                <input
                                  className="sr-only"
                                  type='radio'
                                  name={`attendance-${student.registerNumber}`}
                                  checked={currentRecord?.status === 'Present'}
                                  onChange={()=>handleAttendance(student.registerNumber, 'Present')}
                                />
                                <Check size={15} aria-hidden="true" />
                                Present
                              </label>
                            </td>

                            <td className="px-5 py-3 text-center sm:px-6">
                              <label className={`inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-within:ring-2 focus-within:ring-[#DC2626]/20 ${
                                currentRecord?.status === 'Absent'
                                  ? 'border-[#FCA5A5] bg-[#FEE2E2] text-[#DC2626]'
                                  : 'border-[#E5E0D8] bg-white text-[#6B7280] hover:bg-[#F8F7F4]'
                              }`}>
                                <input
                                  className="sr-only"
                                  type='radio'
                                  name={`attendance-${student.registerNumber}`}
                                  checked={currentRecord?.status === 'Absent'}
                                  onChange={()=>handleAttendance(student.registerNumber, 'Absent')}
                                />
                                <X size={15} aria-hidden="true" />
                                Absent
                              </label>
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end border-t border-[#E5E0D8] p-5 sm:px-6">
                  <button
                    type='submit'
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#701F32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                  >
                    <ClipboardCheck size={16} aria-hidden="true" />
                    Submit Attendance
                  </button>
                </div>
              </section>
            </form>
          )}
        </section>
      </div>
    </main>
  )
}

export default Attendance