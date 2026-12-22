import React, { useContext, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen, CheckCircle2, CloudUpload, Eye, FileText, Pencil, Trash2, Upload } from 'lucide-react'
import MaterialContext from './MaterialContext'
import toast from 'react-hot-toast'
import AuthContext from '../AuthContext'

const UploadStudyMaterials = () => {

  const [title,setTitle] = useState("")
  const[subject , setSubject]=useState("")
  const[department,setDepartment] = useState("")
  const[semester,setSemester]=useState("")
  const[file,setFile]= useState(null)
  const fileInputRef = useRef(null)

  const[editId,setEditId] = useState(null)

  const {createMaterial , material , deleteMaterial , myMaterial} = useContext(MaterialContext)

   const {user} = useContext(AuthContext)
  const getFileName = (fileUrl) => {
  if (!fileUrl) return 'Attachment'

  const fileName = decodeURIComponent(new URL(fileUrl).pathname.split('/').pop() || '')
  return fileName.replace(/^\d+-/, '') || 'Attachment'
}

  const handleSubmit =async(e)=>{

    e.preventDefault()

    try{
        
      const data = new FormData()

      data.append("title",title)
      data.append("subject",subject)
      data.append("department",department)
      data.append("semester",semester)
      if(file){
        data.append("file",file)
      }

      await createMaterial(data,editId)
     
      resetForm()

    }
    catch{
      toast.error("Failed to create material")
    }
  }

  const resetForm=()=>{

    setTitle("")
    setDepartment("")
    setSemester("")
    setSubject("")
    setFile(null)
    fileInputRef.current.value = ""
    setEditId(null)

  }

  const handleEdit = (item)=>{

      setTitle(item.title)
      setSubject(item.subject)
      setDepartment(item.department)
      setSemester(item.semester)
      setEditId(item._id)
      setFile(null)
  }

  const materials = myMaterial.filter(
    (item) => item.createdBy === user?._id
)
  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#252525] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
              <BookOpen size={23} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">Study Materials</h1>
              <p className="mt-1 text-sm text-[#6B7280] sm:text-base">Upload and manage academic resources.</p>
            </div>
          </div>
          <Link
            to="/home"
            className="self-start rounded-lg px-3 py-2 text-sm font-medium text-[#6B7280] transition-colors hover:bg-white hover:text-[#701F32] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#701F32] sm:self-auto"
          >
            Back to Home
          </Link>
        </header>

        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-[#E5E0D8] pb-4">
            <h2 className="text-xl font-semibold text-[#252525]">Upload Study Material</h2>
            <p className="mt-1 text-sm text-[#6B7280]">Share learning resources with your students.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(260px,1fr)]">
              <div className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                   <label htmlFor="material-title" className="mb-2 block text-sm font-medium text-[#252525]">Material title</label>
                   <input
                     id="material-title"
                     placeholder="Enter material title"
                     className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                     value={title}
                     onChange={(e)=>setTitle(e.target.value)}
                   />
                  </div>
                  <div>
                   <label htmlFor="material-subject" className="mb-2 block text-sm font-medium text-[#252525]">Subject</label>
                   <input
                     id="material-subject"
                     placeholder="Enter subject"
                     className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                     value={subject}
                     onChange={(e)=>setSubject(e.target.value)}
                   />
                  </div>
                  <div>
                   <label htmlFor="material-department" className="mb-2 block text-sm font-medium text-[#252525]">Department</label>
                   <select
                     id="material-department"
                     className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                     placeholder="Select the department"
                     value={department}
                     onChange={(e)=>setDepartment(e.target.value)}
                   >
                     <option>Select the department</option>
                     <option>B.com</option>
                     <option>MCA</option>
                     <option>MBA</option>
                     <option>BBA</option>
                     <option>BA</option>
                   </select>
                  </div>
                  <div>
                   <label htmlFor="material-semester" className="mb-2 block text-sm font-medium text-[#252525]">Semester</label>
                   <select
                     id="material-semester"
                     className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                     placeholder="Select the semester"
                     value={semester}
                     onChange={(e)=>setSemester(e.target.value)}
                   >
                     <option>Select the semester</option>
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
              </div>

              <div>
                <label htmlFor="material-file" className="mb-2 block text-sm font-medium text-[#252525]">Document</label>
                <input
                  id="material-file"
                  className="sr-only"
                  type="file"
                  ref={fileInputRef}
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                  onChange={(e)=>setFile(e.target.files[0])}
                />
                <label
                  htmlFor="material-file"
                  className="flex min-h-52 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#CFC8BE] bg-[#FDFCFB] p-5 text-center transition-colors hover:border-[#701F32] focus-within:ring-2 focus-within:ring-[#701F32]/20"
                >
                  {file ? (
                   <>
                     <span className="mb-3 grid size-11 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
                       <FileText size={22} aria-hidden="true" />
                     </span>
                     <span className="inline-flex max-w-full items-center gap-1.5 break-all text-sm font-medium text-[#252525]">
                       {file.name}
                       <CheckCircle2 size={16} className="shrink-0 text-emerald-600" aria-label="File selected" />
                     </span>
                     <span className="mt-2 text-xs text-[#6B7280]">Choose another file</span>
                   </>
                  ) : (
                   <>
                     <CloudUpload size={30} className="mb-3 text-[#701F32]" aria-hidden="true" />
                     <span className="text-sm font-semibold text-[#252525]">Choose a document</span>
                     <span className="mt-1 text-xs text-[#6B7280]">PDF, DOC, DOCX, PPT or PPTX</span>
                     <span className="mt-4 inline-flex items-center gap-2 rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 text-sm font-medium text-[#701F32] shadow-sm">
                       <FileText size={15} aria-hidden="true" />
                       Browse Files
                     </span>
                   </>
                  )}
                </label>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#E5E0D8] pt-5">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#701F32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
              >
                <Upload size={16} aria-hidden="true" />
                {editId ? 'Update Material' : 'Upload Material'}
              </button>
            </div>
          </form>
        </section>

        <section className="mt-6 rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5">
            <h2 className="text-xl font-semibold text-[#252525]">Manage Study Materials</h2>
            <p className="mt-1 text-sm text-[#6B7280]">View and manage your uploaded resources.</p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#E5E0D8]">
            <table className="w-full min-w-[820px] border-collapse text-left">
              <thead>
                <tr className="bg-[#F8F7F4] text-sm text-[#4B5563]">
                  <th scope="col" className="px-4 py-3 font-semibold">Material title</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Subject</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Department</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Semester</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Uploaded by</th>
                  <th scope="col" className="px-4 py-3 font-semibold">Document</th>
                  <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {materials.length > 0 ? materials.map((item)=>(
                  <tr key={item._id} className="border-t border-[#E5E0D8] transition-colors hover:bg-[#FBFAF8]">
                   <td className="px-4 py-4 text-sm font-medium text-[#252525]">
                     <span className="inline-flex items-center gap-2">
                       <FileText size={17} className="shrink-0 text-[#701F32]" aria-hidden="true" />
                       {item.title}
                     </span>
                   </td>
                   <td className="px-4 py-4 text-sm text-[#6B7280]">{item.subject}</td>
                   <td className="px-4 py-4 text-sm">
                     <span className="inline-flex rounded-md bg-[#F8F7F4] px-2.5 py-1 font-medium text-[#4B5563]">{item.department}</span>
                   </td>
                   <td className="px-4 py-4 text-sm text-[#6B7280]">{item.semester}</td>
                   <td className="px-4 py-4 text-sm text-[#6B7280]">{item.uploadedBy?.name || 'Unknown'}</td>
                   <td className="px-4 py-4 text-sm">
                     <a
                       href={item.file}
                       aria-label={`View ${getFileName(item.file)}`}
                       className="inline-flex items-center gap-2 font-medium text-[#4B5563] transition-colors hover:text-[#701F32]"
                     >
                       <Eye size={16} aria-hidden="true" />
                       View Material
                     </a>
                   </td>
                   <td className="px-4 py-4">
                     <div className="flex justify-end gap-2">
                       <button
                         type="button"
                         onClick={()=>handleEdit(item)}
                         aria-label={`Edit ${item.title}`}
                         className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#701F32] px-3 text-sm font-medium text-[#701F32] transition-colors hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#701F32]"
                       >
                         <Pencil size={15} aria-hidden="true" /> Edit
                       </button>
                       <button
                         type="button"
                         onClick={()=>deleteMaterial(item._id)}
                         aria-label={`Delete ${item.title}`}
                         className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FEF2F2] px-3 text-sm font-medium text-[#B42318] transition-colors hover:bg-[#FEE2E2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B42318]"
                       >
                         <Trash2 size={15} aria-hidden="true" /> Delete
                       </button>
                     </div>
                   </td>
                  </tr>
                )) : (
                  <tr>
                   <td className="border-t border-[#E5E0D8] px-4 py-8 text-center text-sm text-[#6B7280]" colSpan={7}>
                     No study materials have been uploaded yet.
                   </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  )
}

export default UploadStudyMaterials