import React, { useEffect, useState } from 'react'
import { useContext } from 'react'
import AdminContext, { DEPARTMENT_OPTIONS } from './AdminContext'
import AdminDashboard from './AdminDashboard'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import { Loader2, Pencil, Plus, X } from 'lucide-react'

const StudentData = () => {



    const {getStudentsData , students , createStudent , updateStudentData , updateStatus} = useContext(AdminContext)
 
    const[status,setStatus] = useState("Active")
    const[isStatusEditOpen , setStatusEditOpen] = useState(false)
    const[search,setSearch] = useState("")
    
    
    const[isEditOpen , setIsEditOpen] = useState(false)
    const [editId , setEditId]=useState(null)
    const[studentName,setStudentName] = useState("")
    const[registerNumber , setRegisterNumber]=useState("")
    const[department,setDepartment]= useState("")
    const[phoneNumber , setPhoneNumber] = useState("")
    const[address, setAddress]=useState("")
    const[batch,setBatch] = useState("")
    const[editStatus , setEditStatus] = useState(null)

    const initialAddForm = {
      studentName: '',
      registerNumber: '',
      department: '',
      batch: '',
      phoneNumber: '',
      address: '',
    }

    const [isAddOpen, setIsAddOpen] = useState(false)
    const [addForm, setAddForm] = useState(initialAddForm)
    const [addTouched, setAddTouched] = useState({})
    const [isAdding, setIsAdding] = useState(false)

    const getAddStudentErrors = (form) => {
      const errors = {}
      const trimmedName = form.studentName.trim()
      const trimmedRegister = form.registerNumber.trim()
      const trimmedDepartment = form.department.trim()
      const trimmedBatch = form.batch.trim()
      const trimmedPhone = form.phoneNumber.trim()
      const trimmedAddress = form.address.trim()

      if (!trimmedName) {
        errors.studentName = 'Student name is required'
      }

      if (!trimmedRegister) {
        errors.registerNumber = 'Register number is required'
      } else if (
        students.some(
          (student) =>
            String(student.registerNumber || '').trim().toLowerCase() ===
            trimmedRegister.toLowerCase()
        )
      ) {
        errors.registerNumber = 'Register number already exists'
      }

      if (!trimmedDepartment) {
        errors.department = 'Department is required'
      }

      if (!trimmedBatch) {
        errors.batch = 'Batch is required'
      } else {
        const batchMatch = /^(\d{4})-(\d{4})$/.exec(trimmedBatch)
        if (!batchMatch || Number(batchMatch[2]) <= Number(batchMatch[1])) {
          errors.batch = 'Use YYYY-YYYY format (e.g., 2023-2026)'
        }
      }

      if (!trimmedPhone) {
        errors.phoneNumber = 'Phone number is required'
      } else if (!/^[6-9]\d{9}$/.test(trimmedPhone)) {
        errors.phoneNumber = 'Enter a valid 10-digit Indian mobile number'
      }

      if (!trimmedAddress) {
        errors.address = 'Address is required'
      }

      return errors
    }

    const addErrors = getAddStudentErrors(addForm)
    const isAddFormValid = Object.keys(addErrors).length === 0

    const openAddModal = () => {
      setAddForm(initialAddForm)
      setAddTouched({})
      setIsAddOpen(true)
    }

    const closeAddModal = () => {
      if (isAdding) return
      setIsAddOpen(false)
      setAddForm(initialAddForm)
      setAddTouched({})
    }

    const handleAddFieldChange = (field, value) => {
      const nextValue =
        field === 'phoneNumber' ? value.replace(/\D/g, '').slice(0, 10) : value
      setAddForm((prev) => ({ ...prev, [field]: nextValue }))
      setAddTouched((prev) => ({ ...prev, [field]: true }))
    }

    const handleAddBlur = (field) => {
      setAddTouched((prev) => ({ ...prev, [field]: true }))
    }

    const handleCreateStudent = async (e) => {
      e.preventDefault()
      if (isAdding) return

      setAddTouched({
        studentName: true,
        registerNumber: true,
        department: true,
        batch: true,
        phoneNumber: true,
        address: true,
      })

      if (!isAddFormValid) return

      try {
        setIsAdding(true)
        await createStudent({
          studentName: addForm.studentName.trim(),
          registerNumber: addForm.registerNumber.trim(),
          department: addForm.department.trim(),
          batch: addForm.batch.trim(),
          phoneNumber: addForm.phoneNumber.trim(),
          address: addForm.address.trim(),
        })
        toast.success('Student added successfully')
        setIsAddOpen(false)
        setAddForm(initialAddForm)
        setAddTouched({})
      } catch (error) {
        toast.error(error.response?.data?.message || error.message || 'Failed to add student')
      } finally {
        setIsAdding(false)
      }
    }

    const[currentPage,setCurrentPage] = useState(1)

    const usersPerPage = 10

    const startIndex = (currentPage-1)*10

    const endIndex = startIndex+usersPerPage

   

    //Edit Student Data
    const handleEdit = (student)=>{

        setEditId(student._id)
        setStudentName(student.studentName)
        setRegisterNumber(student.registerNumber)
        setDepartment(student.department)
        setBatch(student.batch)
        setPhoneNumber(student.phoneNumber)
        setAddress(student.address)
        setIsEditOpen(true)
        
    }

    const handleClose = ()=>{

        setEditId(null)
        setEditStatus(null)
        setIsEditOpen(false)//Closing the student data edit popup
        setStatusEditOpen(false)// Closing the student edit popup
    }

    console.log(students)


    const handleUpdate = async(e)=>{

        e.preventDefault()

        try{

            const data = {

                studentName,
                department,
                registerNumber,
                batch,
                phoneNumber,
                address
                
            }
            
            await updateStudentData(editId,data)

            toast.success("Data Updated Successfully")

            handleClose()
        }

        catch(error){
            console.log(error.message)
            toast.error("Failed to update Data")
        }
    }
  
  //Status update
    const openStatusEdit = (student)=>{

        setStatusEditOpen(true)
        setEditStatus(student.registerNumber)
        setStatus(student.status)

        console.log(registerNumber)
        console.log(status)

    }

    const handleStatusEdit = async(e)=>{

          e.preventDefault()

          try{

            await updateStatus(editStatus,status)

            toast.success("Status Updated Successfully")

          }
          catch(error){
            console.log(error.message)
            toast.error("Failed to Update Status")
          }
    }

    //Search 
   
    const filteredStudents = students.filter((student)=>{
       return student.studentName.toLowerCase().includes(search.toLowerCase()) || 
        student.department.toLowerCase().includes(search.toLowerCase())||
        student.registerNumber.toLowerCase().includes(search.toLowerCase()) ||
        student.batch.includes(search)

       
    }
     )

     const paginatedPages = filteredStudents.slice(startIndex,endIndex)

    
  return (
    <AdminDashboard>
    <div className="min-h-full bg-[#F8F7F4] p-4 sm:p-6 lg:bg-[#FAF8F5] lg:p-8">
      <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-xs font-medium text-[#64748B]">
            <span>Admin</span>
            <span aria-hidden="true">&gt;</span>
            <span className="text-[#701F32]">Student Data</span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">Student Data</h1>
          <p className="mt-1 text-sm text-[#64748B]">View and manage academic student records.</p>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex min-h-11 items-center justify-center gap-2 self-start rounded-md bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#581827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] sm:self-auto"
        >
          <Plus size={18} aria-hidden="true" />
          Add Student
        </button>
      </header>

      <section className="mb-5 flex flex-col items-stretch gap-3 rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="w-full max-w-xl">
          <input
            value={search}
            onChange={(e)=>{setSearch(e.target.value); setCurrentPage(1)}}
            className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] outline-none placeholder:text-[#64748B] focus:border-[#701F32] focus:ring-2 focus:ring-[#701F32]/15"
            placeholder='Search by Name,Roll no , Department , Batch'/>
        </div>
       
        <Link to='/courseStatus' className="inline-flex min-h-11 items-center text-sm font-semibold text-[#701F32] hover:text-[#581827]">Edit Course Status</Link>
      </section>

      <section className="overflow-hidden rounded-lg border border-[#E5E0D8] bg-white shadow-sm">
        <div className="hidden overflow-x-auto lg:block">
          <table className="w-full min-w-[1050px] border-collapse text-left">
            <thead className="bg-[#F7E9EC] text-[#701F32]">
              <tr>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Register Number</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Student Name</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Department</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Batch</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Phone Number</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Address</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Course Status</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Status</th>
                <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wide">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0D8]">
              {paginatedPages.map((student)=>(
                <tr key={student._id} className="transition-colors hover:bg-[#FAF8F5]">
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm font-medium text-[#1E293B]">{student.registerNumber}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm font-semibold text-[#1E293B]">{student.studentName}</td>
                  <td className="px-4 py-3.5 text-sm text-[#64748B]">{student.department}</td>
                  <td className="px-4 py-3.5 text-sm text-[#64748B]">{student.batch}</td>
                  <td className="whitespace-nowrap px-4 py-3.5 text-sm text-[#64748B]">{student.phoneNumber}</td>
                  <td className="max-w-56 px-4 py-3.5 text-sm text-[#64748B]">{student.address}</td>
                  <td className="px-4 py-3.5 text-sm text-[#64748B]">{student.courseCompletionStatus}</td>
                  <td className="px-4 py-3.5">
                    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                      student.courseCompletionStatus === "Cleared"
                        ? "bg-blue-50 text-blue-700"
                        : student.status === "Active"
                          ? "bg-green-50 text-green-700"
                          : student.status === "Pending"
                            ? "bg-amber-50 text-amber-700"
                            : "bg-red-50 text-red-700"
                    }`}>
                      {student.courseCompletionStatus === "Cleared" ? "Graduated " : student.status}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-3.5">
                    <button onClick={()=>handleEdit(student)} className="mr-2 rounded-md border border-[#701F32] bg-white px-3 py-2 text-xs font-semibold text-[#701F32] transition-colors hover:bg-[#F7E9EC]">Edit Details</button>
                    <button onClick={()=>openStatusEdit(student)} className="mr-2 rounded-md bg-[#701F32] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#581827]">Edit Status</button>
                    <button className="rounded-md bg-red-600 px-3 py-2 text-xs font-semibold text-white">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 lg:hidden">
          {paginatedPages.map((student)=>(
            <article key={student._id} className="min-w-0 overflow-hidden rounded-xl border border-[#E5E0D8] bg-white p-4 shadow-sm">
              <header className="flex min-w-0 items-start gap-3 border-b border-[#E5E0D8] pb-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F6E8EC] text-lg font-semibold text-[#701F32]">
                  {student.studentName.charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="break-words text-sm font-bold text-[#1E293B]">{student.studentName}</h2>
                  <p className="mt-1 break-all text-xs text-[#64748B]">{student.registerNumber}</p>
                  <span className={`mt-2 inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                    student.courseCompletionStatus === "Cleared"
                      ? "bg-blue-50 text-blue-700"
                      : student.status === "Active"
                        ? "bg-green-50 text-green-700"
                        : student.status === "Pending"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-red-50 text-red-700"
                  }`}>
                    {student.courseCompletionStatus === "Cleared" ? "Graduated " : student.status}
                  </span>
                </div>
              </header>
              <div className="grid grid-cols-2 gap-3 border-b border-[#E5E0D8] py-4">
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">Department</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{student.department}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">Batch</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{student.batch}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">Phone Number</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{student.phoneNumber}</p>
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-[#64748B]">Course Status</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{student.courseCompletionStatus}</p>
                </div>
                <div className="col-span-2 min-w-0">
                  <p className="text-xs text-[#64748B]">Address</p>
                  <p className="mt-1 break-words text-sm text-[#1E293B]">{student.address}</p>
                </div>
              </div>
              <footer className="grid grid-cols-2 gap-2 pt-4">
                <button onClick={()=>handleEdit(student)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#701F32] bg-white px-3 py-2 text-xs font-semibold text-[#701F32] hover:bg-[#F7E9EC]">
                  <Pencil size={15} aria-hidden="true" />
                  Edit Details
                </button>
                <button onClick={()=>openStatusEdit(student)} className="min-h-11 rounded-md bg-[#701F32] px-3 py-2 text-xs font-semibold text-white hover:bg-[#581827]">Edit Status</button>
              </footer>
            </article>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D8] px-4 py-3">
          <div className="flex gap-2">
            <button onClick={()=>setCurrentPage(currentPage-1)} className="min-h-11 rounded-md border border-[#E5E0D8] bg-white px-3 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC]">Previous</button>
            <button onClick={()=>setCurrentPage(currentPage+1)} className="min-h-11 rounded-md border border-[#E5E0D8] bg-white px-3 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC]">Next</button>
          </div>
          <button className="min-h-11 rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white">Delete all</button>
        </div>
      </section>

      {isAddOpen && (
        <section>
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="add-student-modal-title"
              className="max-h-[calc(100dvh-2rem)] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-xl sm:p-6"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#C5A059] pb-3">
                <div>
                  <h2 id="add-student-modal-title" className="text-xl font-bold text-[#1E293B]">
                    Add Student
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Enter student details to create a new record.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeAddModal}
                  disabled={isAdding}
                  aria-label="Close modal"
                  className="rounded-md p-1.5 text-[#64748B] transition-colors hover:bg-[#FAF8F5] hover:text-[#1E293B] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleCreateStudent} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="add-student-name" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Student Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-student-name"
                      type="text"
                      required
                      disabled={isAdding}
                      value={addForm.studentName}
                      onChange={(e) => handleAddFieldChange('studentName', e.target.value)}
                      onBlur={() => handleAddBlur('studentName')}
                      placeholder="Enter student name"
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.studentName && addErrors.studentName && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.studentName}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="add-student-register" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Register Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-student-register"
                      type="text"
                      required
                      disabled={isAdding}
                      value={addForm.registerNumber}
                      onChange={(e) => handleAddFieldChange('registerNumber', e.target.value)}
                      onBlur={() => handleAddBlur('registerNumber')}
                      placeholder="Enter register number"
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.registerNumber && addErrors.registerNumber && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.registerNumber}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="add-student-department" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Department <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="add-student-department"
                      required
                      disabled={isAdding}
                      value={addForm.department}
                      onChange={(e) => handleAddFieldChange('department', e.target.value)}
                      onBlur={() => handleAddBlur('department')}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    >
                      <option value="" disabled>Select the department</option>
                      {DEPARTMENT_OPTIONS.map((dept) => (
                        <option key={dept} value={dept}>{dept}</option>
                      ))}
                    </select>
                    {addTouched.department && addErrors.department && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.department}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="add-student-batch" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Batch <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-student-batch"
                      type="text"
                      required
                      disabled={isAdding}
                      value={addForm.batch}
                      onChange={(e) => handleAddFieldChange('batch', e.target.value)}
                      onBlur={() => handleAddBlur('batch')}
                      placeholder="e.g., 2023-2026"
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.batch && addErrors.batch && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.batch}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="add-student-phone" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Phone Number <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="add-student-phone"
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      required
                      disabled={isAdding}
                      value={addForm.phoneNumber}
                      onChange={(e) => handleAddFieldChange('phoneNumber', e.target.value)}
                      onBlur={() => handleAddBlur('phoneNumber')}
                      placeholder="10-digit Indian mobile number"
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.phoneNumber && addErrors.phoneNumber && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.phoneNumber}</p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="add-student-address" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Address <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="add-student-address"
                      rows={3}
                      required
                      disabled={isAdding}
                      value={addForm.address}
                      onChange={(e) => handleAddFieldChange('address', e.target.value)}
                      onBlur={() => handleAddBlur('address')}
                      placeholder="Enter full address"
                      className="w-full resize-y rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] placeholder:text-[#64748B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15 disabled:bg-[#FAF8F5]"
                    />
                    {addTouched.address && addErrors.address && (
                      <p className="mt-1 text-xs text-red-600">{addErrors.address}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col-reverse justify-end gap-2 border-t border-[#E5E0D8] pt-4 sm:flex-row">
                  <button
                    type="button"
                    onClick={closeAddModal}
                    disabled={isAdding}
                    className="min-h-11 rounded-md border border-[#701F32] bg-white px-4 py-2 text-sm font-semibold text-[#701F32] transition-colors hover:bg-[#F7E9EC] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!isAddFormValid || isAdding}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#701F32] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#581827] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isAdding ? (
                      <>
                        <Loader2 size={16} className="animate-spin" aria-hidden="true" />
                        Adding...
                      </>
                    ) : (
                      <>
                        <Plus size={16} aria-hidden="true" />
                        Add Student
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}

      <section>
        {isEditOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center">
            <div className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-xl sm:p-6">
              <h2 className="mb-5 border-b border-[#C5A059] pb-3 text-xl font-bold text-[#1E293B]">
                Edit student
              </h2>
              <form onSubmit={handleUpdate} className="space-y-3">
                <input type='text'
                  value={studentName}
                  className='w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15'
                  placeholder='Student Name'
                  onChange={(e)=>setStudentName(e.target.value)}
                />
                <input type='text'
                  value={department}
                  className='w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15'
                  placeholder='Student Department'
                  onChange={(e)=>setDepartment(e.target.value)}
                />
                <input type='text'
                  value={registerNumber}
                  className='w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15'
                  placeholder='Student Register Number'
                  onChange={(e)=>setRegisterNumber(e.target.value)}
                />
                <input type='text'
                  value={batch}
                  className='w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15'
                  placeholder='Student Register Number'
                  onChange={(e)=>setBatch(e.target.value)}
                />
                <input type='text'
                  value={phoneNumber}
                  className='w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15'
                  placeholder='Student Phone Number'
                  onChange={(e)=>setPhoneNumber(e.target.value)}
                />
                <input type='text'
                  value={address}
                  className='w-full rounded-md border border-[#E5E0D8] bg-white p-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15'
                  placeholder='Student Address'
                  onChange={(e)=>setAddress(e.target.value)}
                />
                <div className="flex flex-col-reverse justify-end gap-2 pt-2 sm:flex-row">
                  <button onClick={handleClose} className="min-h-11 rounded-md border border-[#701F32] bg-white px-4 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC]">Cancel</button>
                  <button className="min-h-11 rounded-md bg-[#701F32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#581827]">Save Changes</button>
                </div>
              </form>
            </div>
          </div>
        )}
      </section>

      {isStatusEditOpen && (
        <section>
          <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center">
            <div className="max-h-[calc(100dvh-2rem)] w-full max-w-lg overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-xl sm:p-6">
              <h2 className="mb-5 border-b border-[#C5A059] pb-3 text-xl font-bold text-[#1E293B]">Edit Status</h2>
              <form onSubmit={handleStatusEdit} className="space-y-4">
                <select value={status}
                  className='w-full rounded-md border border-[#E5E0D8] bg-white px-3 py-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15'
                  onChange={(e)=>setStatus(e.target.value)}>
                  <option value="Active">Active</option>
                  <option value="Discontinue">Discontinue</option>
                </select>
                <div className="flex flex-col-reverse justify-end gap-2 sm:flex-row">
                  <button onClick={handleClose} className="min-h-11 rounded-md border border-[#701F32] bg-white px-4 py-2 text-sm font-semibold text-[#701F32] hover:bg-[#F7E9EC]">Cancel</button>
                  <button type='submit' className="min-h-11 rounded-md bg-[#701F32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#581827]">Update Status</button>
                </div>
              </form>
            </div>
          </div>
        </section>
      )}
    </div>
    </AdminDashboard>
  )
}

export default StudentData