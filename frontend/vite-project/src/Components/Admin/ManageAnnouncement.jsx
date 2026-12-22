import React from 'react'
import { useContext,useState,useEffect,useRef } from "react";
import { CalendarDays, FileText, Megaphone, Pencil, Trash2, Users, X } from 'lucide-react'
import AnnouncementContext from '../Announcement/AnnouncementContext';
import AdminDashboard from './AdminDashboard';
// import { HandleBottomRight } from 'lucide-react';
import toast from 'react-hot-toast'


const getFileName = (fileUrl) => {
  if (!fileUrl) return 'Attachment'

  const fileName = decodeURIComponent(new URL(fileUrl).pathname.split('/').pop() || '')
  return fileName.replace(/^\d+-/, '') || 'Attachment'
}
const ManageAnnouncement = () => {

    const {announcement,createAnnouncement,deleteAnnouncement} = useContext(AnnouncementContext)

    const fileInputRef = useRef(null)

    const[isEditOpen,setIsEditOpen] = useState(false)

    const[title,setTitle] = useState("")
    const[content,setContent] = useState("")
    const[author,setAuthor]=useState("")
    const[file,setFile] = useState("")
    const[editId,setEditId] = useState("")



    const handleEditOpen=(item)=>{

    setIsEditOpen(true)
    setTitle(item.title)
    setContent(item.content)
    setAuthor(item.author)
    setEditId(item._id)
    }

    const resetForm = ()=>{

    
    setTitle("")
    setContent("")
    setAuthor("")
    setIsEditOpen(false)
  
    }
    const handleClose=()=>{

        setIsEditOpen(false)
        setEditId(null)
    }

    const handleSubmit = async(e)=>{

     e.preventDefault()

   const data =  new FormData()

   data.append('title',title)
   data.append('content',content)
   data.append('author',author)

   if(file){
      data.append('file',file)
   }
    try {
      await createAnnouncement(data, editId);
      resetForm();
    } catch(error) {
          
      console.log(error.message)
      
    }
  }


    
    const now = new Date()
    const announcementsThisMonth = announcement.filter((item) => {
      if (!item.createdAt) return false
      const createdDate = new Date(item.createdAt)
      if (Number.isNaN(createdDate.getTime())) return false
      return (
        createdDate.getMonth() === now.getMonth() &&
        createdDate.getFullYear() === now.getFullYear()
      )
    }).length

    const totalContributors = new Set(
      announcement
        .map((item) => item.author?.trim().toLowerCase())
        .filter(Boolean)
    ).size

    const formatDate = (dateValue) => {
      if (!dateValue) return '—'
      const date = new Date(dateValue)
      if (Number.isNaN(date.getTime())) return '—'
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    }

  return (
    <AdminDashboard>
      <div className="min-h-full bg-[#F8F7F4] px-4 py-6 text-[#1E293B] sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <header className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D8] bg-white text-[#701F32]">
              <Megaphone size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
                Manage Announcements
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Monitor and manage campus announcements.
              </p>
            </div>
          </header>

          <section aria-label="Announcement statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <Megaphone size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Total Announcements
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {announcement.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Announcements This Month
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {announcementsThisMonth}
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
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E5E0D8] bg-[#F8F7F4] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                    <th scope="col" className="px-5 py-3.5">Announcement Title</th>
                    <th scope="col" className="px-5 py-3.5">Department</th>
                    <th scope="col" className="px-5 py-3.5">Posted By</th>
                    <th scope="col" className="px-5 py-3.5">Published Date</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8]">
                  {announcement.length > 0 ? (
                    announcement.map((item) => (
                      <tr key={item._id} className="transition-colors hover:bg-[#F8F7F4]">
                        <td className="max-w-md px-5 py-4 align-top">
                          <p className="text-sm font-semibold text-[#1E293B]">{item.title}</p>
                          {item.content && (
                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#64748B]">
                              {item.content}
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
                          {item.author || '—'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 align-top text-sm text-[#64748B]">
                          {formatDate(item.createdAt)}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right align-top">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditOpen(item)}
                              title="Edit announcement"
                              aria-label={`Edit ${item.title}`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[#701F32] bg-white px-3 py-1.5 text-xs font-semibold text-[#701F32] transition-colors hover:bg-[#701F32] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                            >
                              <Pencil size={14} aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteAnnouncement(item._id)}
                              title="Delete announcement"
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
                            <Megaphone size={20} strokeWidth={1.8} aria-hidden="true" />
                          </span>
                          <p className="text-sm font-semibold text-[#1E293B]">No Announcements</p>
                          <p className="text-xs text-[#64748B]">
                            There are no campus announcements to display right now.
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
              aria-labelledby="edit-announcement-heading"
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-6 shadow-md"
            >
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
                <div>
                  <h2 id="edit-announcement-heading" className="text-lg font-semibold text-[#1E293B]">
                    Edit Announcement
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Update the announcement details below.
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
                  <label htmlFor="edit-announcement-title" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Announcement Title
                  </label>
                  <input
                    id="edit-announcement-title"
                    type='text'
                    placeholder='Enter title'
                    onChange={(e)=>setTitle(e.target.value)}
                    value={title}
                    className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div>
                  <label htmlFor="edit-announcement-content" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Content
                  </label>
                  <textarea
                    id="edit-announcement-content"
                    rows={4}
                    placeholder='Enter Content'
                    onChange={(e)=>setContent(e.target.value)}
                    value={content}
                    className="w-full resize-y rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm leading-6 text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div>
                  <label htmlFor="edit-announcement-author" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Posted By
                  </label>
                  <input
                    id="edit-announcement-author"
                    type='text'
                    placeholder='Enter Announcer name'
                    onChange={(e)=>setAuthor(e.target.value)}
                    value={author}
                    className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div>
                  <label htmlFor="edit-announcement-file" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Attachment
                  </label>
                  <input
                    id="edit-announcement-file"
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

export default ManageAnnouncement