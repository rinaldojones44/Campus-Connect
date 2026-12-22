import { useContext, useState, useRef } from "react";
import { BookOpen, Building2, FileText, Pencil, Trash2, Users, X } from 'lucide-react';
import MaterialContext from '../Material/MaterialContext';
import AdminDashboard from './AdminDashboard';

const getFileName = (fileUrl) => {
  if (!fileUrl) return 'Attachment'

  const fileName = decodeURIComponent(new URL(fileUrl).pathname.split('/').pop() || '')
  return fileName.replace(/^\d+-/, '') || 'Attachment'
}

const ManageStudyMaterial = () => {

    const {material,createMaterial,deleteMaterial} = useContext(MaterialContext)

    const fileInputRef = useRef(null)

    const[isEditOpen,setIsEditOpen] = useState(false)

    const[title,setTitle] = useState("")
    const[subject,setSubject] = useState("")
    const[department,setDepartment] = useState("")
    const[semester,setSemester] = useState("")
    const[file,setFile] = useState(null)
    const[editId,setEditId] = useState(null)

    const handleEditOpen=(item)=>{

        setIsEditOpen(true)
        setTitle(item.title || "")
        setSubject(item.subject || "")
        setDepartment(item.department || "")
        setSemester(item.semester ?? "")
        setFile(null)
        setEditId(item._id)
    }

    const resetForm = ()=>{

        setTitle("")
        setSubject("")
        setDepartment("")
        setSemester("")
        setFile(null)
        setEditId(null)
        if(fileInputRef.current){
            fileInputRef.current.value = ""
        }
        setIsEditOpen(false)
    }

    const handleClose=()=>{

        resetForm()
    }

    const handleSubmit = async(e)=>{

        e.preventDefault()

        const data = new FormData()

        data.append('title',title)
        data.append('subject',subject)
        data.append('department',department)
        data.append('semester',semester)
        

        if(file){
            data.append('file',file)
        }

        try {
            await createMaterial(data, editId);
            resetForm();
        } catch(error) {
            console.log(error.message)
        }
    }

    const totalDepartments = new Set(
      material
        .map((item) => item.department?.trim().toLowerCase())
        .filter(Boolean)
    ).size

    const totalContributors = new Set(
      material
        .map((item) => item.uploadedBy?._id || item.uploadedBy?.name?.trim().toLowerCase())
        .filter(Boolean)
    ).size

  return (
    <AdminDashboard>
      <div className="min-h-full bg-[#F8F7F4] px-4 py-6 text-[#1E293B] sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <header className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D8] bg-white text-[#701F32]">
              <BookOpen size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
                Manage Study Materials
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Monitor and manage uploaded study materials.
              </p>
            </div>
          </header>

          <section aria-label="Study material statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <BookOpen size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Total Materials
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {material.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <Building2 size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Departments Covered
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {totalDepartments}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <Users size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Total Contributors
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {totalContributors}
                </p>
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-lg border border-[#E5E0D8] bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E5E0D8] bg-[#F8F7F4] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                    <th scope="col" className="px-5 py-3.5">Material Title</th>
                    <th scope="col" className="px-5 py-3.5">Department</th>
                    <th scope="col" className="px-5 py-3.5">Semester</th>
                    <th scope="col" className="px-5 py-3.5">Uploaded By</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8]">
                  {material.length > 0 ? (
                    material.map((item) => (
                      <tr key={item._id} className="transition-colors hover:bg-[#F8F7F4]">
                        <td className="max-w-md px-5 py-4 align-top">
                          <p className="text-sm font-semibold text-[#1E293B]">{item.title}</p>
                          {item.subject && (
                            <p className="mt-1 text-xs text-[#64748B]">
                              {item.subject}
                            </p>
                          )}
                          {item.file && (
                            <a
                              href={item.file}
                              target="_blank"
                              rel="noreferrer"
                              className="mt-2 inline-flex max-w-full items-center gap-1.5 text-xs font-medium text-[#701F32] hover:underline"
                            >
                              <FileText size={13} className="shrink-0" aria-hidden="true" />
                              <span className="truncate">{getFileName(item.file)}</span>
                            </a>
                          )}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 align-top text-sm text-[#4B5563]">
                          {item.department || '—'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 align-top text-sm text-[#4B5563]">
                          {item.semester ? `Semester ${item.semester}` : '—'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 align-top text-sm text-[#4B5563]">
                          {item.uploadedBy?.name || 'Unknown'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right align-top">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditOpen(item)}
                              title="Edit study material"
                              aria-label={`Edit ${item.title}`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[#701F32] bg-white px-3 py-1.5 text-xs font-semibold text-[#701F32] transition-colors hover:bg-[#701F32] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                            >
                              <Pencil size={14} aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteMaterial(item._id)}
                              title="Delete study material"
                              aria-label={`Delete ${item.title}`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[#DC2626] bg-white px-3 py-1.5 text-xs font-semibold text-[#DC2626] transition-colors hover:bg-[#DC2626] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626]"
                            >
                              <Trash2 size={14} aria-hidden="true" />
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-5 py-14 text-center">
                        <div className="mx-auto flex max-w-sm flex-col items-center gap-2 text-[#64748B]">
                          <span className="flex h-11 w-11 items-center justify-center rounded-md border border-[#E5E0D8] bg-[#F8F7F4] text-[#701F32]">
                            <BookOpen size={20} strokeWidth={1.8} aria-hidden="true" />
                          </span>
                          <p className="text-sm font-semibold text-[#1E293B]">No Study Materials</p>
                          <p className="text-xs text-[#64748B]">
                            There are no study materials to display right now.
                          </p>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {isEditOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="edit-material-heading"
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-6 shadow-md"
            >
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
                <div>
                  <h2 id="edit-material-heading" className="text-lg font-semibold text-[#1E293B]">
                    Edit Study Material
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Update the study material details below.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label="Close modal"
                  title="Close"
                  className="rounded-md p-1.5 text-[#64748B] transition-colors hover:bg-[#F8F7F4] hover:text-[#1E293B]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="edit-material-title" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Material Title
                  </label>
                  <input
                    id="edit-material-title"
                    type='text'
                    placeholder='Enter title'
                    onChange={(e)=>setTitle(e.target.value)}
                    value={title}
                    className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div>
                  <label htmlFor="edit-material-subject" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Subject
                  </label>
                  <input
                    id="edit-material-subject"
                    type='text'
                    placeholder='Enter Subject'
                    onChange={(e)=>setSubject(e.target.value)}
                    value={subject}
                    className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-material-department" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Department
                    </label>
                    <select
                      id="edit-material-department"
                      value={department}
                      onChange={(e)=>setDepartment(e.target.value)}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                    >
                      <option value="">Select the department</option>
                      <option value="B.com">B.com</option>
                      <option value="MCA">MCA</option>
                      <option value="MBA">MBA</option>
                      <option value="BBA">BBA</option>
                      <option value="BA">BA</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="edit-material-semester" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Semester
                    </label>
                    <select
                      id="edit-material-semester"
                      value={semester}
                      onChange={(e)=>setSemester(e.target.value)}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                    >
                      <option value="">Select the semester</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4</option>
                      <option value="5">5</option>
                      <option value="6">6</option>
                      <option value="7">7</option>
                      <option value="8">8</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="edit-material-file" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Document
                  </label>
                  <input
                    id="edit-material-file"
                    type="file"
                    ref={fileInputRef}
                    accept=".pdf,.doc,.docx,.ppt,.pptx"
                    onChange={(e)=>setFile(e.target.files[0])}
                    className="block w-full rounded-md border border-[#E5E0D8] bg-[#F8F7F4] text-sm text-[#4B5563] file:mr-3 file:border-0 file:border-r file:border-[#E5E0D8] file:bg-white file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-[#701F32] hover:file:bg-[#F8F7F4] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    Accepted formats: PDF, DOC, DOCX, PPT, PPTX.
                  </p>
                </div>

                <div className="flex flex-col-reverse gap-2 border-t border-[#E5E0D8] pt-4 sm:flex-row sm:justify-end">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="rounded-md border border-[#E5E0D8] bg-white px-4 py-2 text-sm font-medium text-[#4B5563] transition-colors hover:bg-[#F8F7F4] hover:text-[#1E293B] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                  >
                    Cancel
                  </button>
                  <button
                    type='submit'
                    className="rounded-md bg-[#701F32] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                  >
                    Submit Changes
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </AdminDashboard>
  )

}

export default ManageStudyMaterial
