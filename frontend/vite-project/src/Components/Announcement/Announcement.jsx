import { useContext, useState , useRef , useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CloudUpload, FileText, Megaphone, Pencil, Send, Trash2 } from 'lucide-react'
import toast from 'react-hot-toast'
import AnnouncementContext from './AnnouncementContext'
import AuthContext from '../AuthContext'

const getFileName = (fileUrl) => {
  if (!fileUrl) return 'Attachment'

  const fileName = decodeURIComponent(new URL(fileUrl).pathname.split('/').pop() || '')
  return fileName.replace(/^\d+-/, '') || 'Attachment'
}



const Announcement = () => {

       const [ title , setTitle] = useState("")
        const [ content , setContent] = useState("")
        const [ author , setAuthor] = useState("")
        const[file,setFile] = useState(null)
        const[editId,setEditId]=useState(null)
        const fileInputRef = useRef(null)
         

  const{user} = useContext(AuthContext)
 const {myAnnouncement,deleteAnnouncement,createAnnouncement,getMyAnnouncement} = useContext(AnnouncementContext)
 
 const resetForm = () => {
    setTitle("");
    setContent("");
    setAuthor("");
    fileInputRef.current.value = ""
    setFile(null)
    setEditId(null);
  };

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
    } catch {
      toast.error('Failed to save announcement. Please try again.');
    }
  }

 

  const editAnnouncement = (item) => {
    setTitle(item.title)
    setContent(item.content)
    setAuthor(item.author)
    setEditId(item._id)
  }

  const filteredAnnouncements = myAnnouncement.filter(
    (item) => item.createdBy === user?._id
)
 
 useEffect(()=>{
    filteredAnnouncements
  },[])
  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#252525] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <Megaphone size={27} className="mt-1 shrink-0 text-[#701F32]" strokeWidth={2} aria-hidden="true" />
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">Announcements</h1>
              <p className="mt-1 text-sm text-[#6B7280] sm:text-base">Create and manage campus announcements</p>
            </div>
          </div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link to="/home" className="text-[#6B7280] hover:text-[#701F32]">Home</Link>
            <span className="text-[#A3A3A3]" aria-hidden="true">/</span>
            <span className="font-medium text-[#701F32]" aria-current="page">Announcements</span>
          </nav>
        </header>

        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-[#E5E0D8] pb-4">
            <h2 className="text-xl font-semibold text-[#252525]">{editId ? 'Edit Announcement' : 'Create Announcement'}</h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="announcement-title" className="mb-2 block text-sm font-medium text-[#252525]">Announcement title</label>
              <input
                id="announcement-title"
                required
                value={title}
                onChange={(e)=>{setTitle(e.target.value)}}
                placeholder="Enter the announcement title"
                className="w-full rounded-lg border border-[#E5E0D8] bg-white px-4 py-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
              />
            </div>

            <div>
              <label htmlFor="announcement-content" className="mb-2 block text-sm font-medium text-[#252525]">Content</label>
              <textarea
                id="announcement-content"
                required
                value={content}
                onChange={(e)=>{setContent(e.target.value)}}
                placeholder="Write your announcement..."
                rows="7"
                className="w-full resize-y rounded-lg border border-[#E5E0D8] bg-white px-4 py-3 text-sm leading-6 text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
              />
            </div>

            <div>
              <label htmlFor="announcement-author" className="mb-2 block text-sm font-medium text-[#252525]">Author name</label>
              <input
                id="announcement-author"
                required
                value={author}
                onChange={(e)=>{setAuthor(e.target.value)}}
                placeholder="Enter your name"
                className="w-full rounded-lg border border-[#E5E0D8] bg-white px-4 py-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
              />
            </div>

            <div>
              <label htmlFor="announcement-file" className="mb-2 block text-sm font-medium text-[#252525]">File attachment</label>
              <input
                id="announcement-file"
                className="sr-only"
                type="file"
                ref={fileInputRef}
                accept=".pdf,.doc,.docx,.ppt,.pptx"
                onChange={(e)=>setFile(e.target.files[0])}
              />
              <label
                htmlFor="announcement-file"
                className="flex min-h-28 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed border-[#CFC8BE] bg-[#FDFCFB] px-4 py-5 text-center transition-colors hover:border-[#701F32] focus-within:ring-2 focus-within:ring-[#701F32]/20"
              >
                {file ? (
                  <>
                    <FileText size={23} className="mb-2 text-[#701F32]" aria-hidden="true" />
                    <span className="max-w-full break-all text-sm font-medium text-[#252525]">{file.name}</span>
                  </>
                ) : (
                  <>
                    <CloudUpload size={25} className="mb-2 text-[#701F32]" aria-hidden="true" />
                    <span className="text-sm font-medium text-[#701F32]">Click to upload attachment</span>
                    <span className="mt-1 text-xs text-[#6B7280]">PDF, Word or PowerPoint</span>
                  </>
                )}
              </label>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#701F32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] sm:w-auto"
              >
                <Send size={16} aria-hidden="true" />
                {editId ? 'Update Announcement' : 'Publish Announcement'}
              </button>
            </div>
          </form>
        </section>

        <section className="mt-6 rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
          <h2 className="mb-5 text-xl font-semibold text-[#252525]">Manage Announcements</h2>

          {filteredAnnouncements.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[700px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E5E0D8] bg-[#F8F7F4] text-sm text-[#4B5563]">
                    <th scope="col" className="px-4 py-3 font-semibold">Title</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Content</th>
                    <th scope="col" className="px-4 py-3 font-semibold">Author</th>
                    <th scope="col" className="px-4 py-3 font-semibold">File</th>
                    <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAnnouncements.map((item)=>(
                    <tr key={item._id} className="border-b border-[#E5E0D8] transition-colors last:border-b-0 hover:bg-[#FBFAF8]">
                      <td className="max-w-48 break-words px-4 py-4 align-top text-sm font-semibold text-[#252525]">{item.title}</td>
                      <td className="max-w-md whitespace-pre-wrap break-words px-4 py-4 align-top text-sm leading-6 text-[#6B7280]">{item.content}</td>
                      <td className="max-w-40 break-words px-4 py-4 align-top text-sm text-[#4B5563]">{item.author}</td>
                      <td className="px-4 py-4 align-top text-sm">
                        {item.file ? (
                          <a href={item.file} className="inline-flex max-w-full items-center gap-2 text-[#701F32] hover:underline">
                            <FileText size={16} className="shrink-0" aria-hidden="true" />
                            <span className="break-all">{getFileName(item.file)}</span>
                          </a>
                        ) : <span className="text-[#6B7280]">No file</span>}
                      </td>
                      <td className="px-4 py-4 align-top">
                        <div className="flex justify-end gap-2">
                          <button
                            type="button"
                            onClick={()=>editAnnouncement(item)}
                            aria-label={`Edit ${item.title}`}
                            title="Edit announcement"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#701F32] px-3 text-sm font-medium text-[#701F32] transition-colors hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#701F32]"
                          >
                            <Pencil size={15} aria-hidden="true" />
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={()=>deleteAnnouncement(item._id)}
                            aria-label={`Delete ${item.title}`}
                            title="Delete announcement"
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#FEF2F2] px-3 text-sm font-medium text-[#B42318] transition-colors hover:bg-[#FEE2E2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B42318]"
                          >
                            <Trash2 size={15} aria-hidden="true" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="border-t border-[#E5E0D8] py-8 text-center text-sm text-[#6B7280]">No announcements have been published yet.</p>
          )}
        </section>
      </div>
    </main>
  )
}


export default Announcement 