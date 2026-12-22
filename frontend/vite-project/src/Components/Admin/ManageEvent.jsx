import { useContext, useState, useRef } from "react";
import { CalendarDays, Image, Link2, Pencil, Trash2, Users, X } from 'lucide-react';
import EventContext from '../Event/EventContext';
import AdminDashboard from './AdminDashboard';

const getFileName = (fileUrl) => {
  if (!fileUrl) return 'No image'

  const fileName = decodeURIComponent(new URL(fileUrl).pathname.split('/').pop() || '')
  return fileName.replace(/^\d+-/, '') || 'No image'
}

const ManageEvent = () => {

    const {event,createEvent,deleteEvent} = useContext(EventContext)

    const fileInputRef = useRef(null)

    const[isEditOpen,setIsEditOpen] = useState(false)

    const[title,setTitle] = useState("")
    const[content,setContent] = useState("")
    const[date,setDate] = useState("")
    const[time,setTime] = useState("")
    const[venue,setVenue] = useState("")
    const[organizer,setOrganizer] = useState("")
    const[registerLink,setRegisterLink] = useState("")
    const[image,setImage] = useState(null)
    const[editId,setEditId] = useState(null)

    const handleEditOpen=(item)=>{

        setIsEditOpen(true)
        setTitle(item.title || "")
        setContent(item.content || "")
        setDate(item.date || "")
        setTime(item.time || "")
        setVenue(item.venue || "")
        setOrganizer(item.organizer || "")
        setRegisterLink(item.registerLink || "")
        setImage(null)
        setEditId(item._id)
    }

    const resetForm = ()=>{

        setTitle("")
        setContent("")
        setDate("")
        setTime("")
        setVenue("")
        setOrganizer("")
        setRegisterLink("")
        setImage(null)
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
        data.append('content',content)
        data.append('date',date)
        data.append('time',time)
        data.append('venue',venue)
        data.append('organizer',organizer)
        data.append('registerLink',registerLink)

        if(image){
            data.append('image',image)
        }

        try {
            await createEvent(data, editId);
            resetForm();
        } catch(error) {
            console.log(error.message)
        }
    }

    const now = new Date()
    const eventsThisMonth = event.filter((item) => {
      if (!item.date) return false
      const parts = String(item.date).split('-')
      if (parts.length === 3) {
        const year = Number(parts[0])
        const month = Number(parts[1]) - 1
        return year === now.getFullYear() && month === now.getMonth()
      }
      const eventDate = new Date(item.date)
      if (Number.isNaN(eventDate.getTime())) return false
      return (
        eventDate.getMonth() === now.getMonth() &&
        eventDate.getFullYear() === now.getFullYear()
      )
    }).length

    const totalOrganizers = new Set(
      event
        .map((item) => item.organizer?.trim().toLowerCase())
        .filter(Boolean)
    ).size

  return (
    <AdminDashboard>
      <div className="min-h-full bg-[#F8F7F4] px-4 py-6 text-[#1E293B] sm:px-6 sm:py-8 lg:px-8">
        <div className="mx-auto max-w-7xl space-y-6">
          <header className="flex items-start gap-3">
            <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E5E0D8] bg-white text-[#701F32]">
              <CalendarDays size={20} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
                Manage Events
              </h1>
              <p className="mt-1 text-sm text-[#64748B]">
                Monitor and manage campus events.
              </p>
            </div>
          </header>

          <section aria-label="Event statistics" className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Total Events
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {event.length}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Events This Month
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {eventsThisMonth}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-lg border border-[#E5E0D8] bg-white p-5 shadow-sm sm:col-span-2 lg:col-span-1">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-[#F8F7F4] text-[#701F32]">
                <Users size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium uppercase tracking-wide text-[#64748B]">
                  Total Organizers
                </p>
                <p className="mt-1 text-2xl font-bold text-[#1E293B]">
                  {totalOrganizers}
                </p>
              </div>
            </div>
          </section>

          <section className="overflow-hidden rounded-lg border border-[#E5E0D8] bg-white shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[880px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-[#E5E0D8] bg-[#F8F7F4] text-xs font-semibold uppercase tracking-wide text-[#4B5563]">
                    <th scope="col" className="px-5 py-3.5">Event Title</th>
                    <th scope="col" className="px-5 py-3.5">Date &amp; Time</th>
                    <th scope="col" className="px-5 py-3.5">Venue</th>
                    <th scope="col" className="px-5 py-3.5">Organizer</th>
                    <th scope="col" className="px-5 py-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E0D8]">
                  {event.length > 0 ? (
                    event.map((item) => (
                      <tr key={item._id} className="transition-colors hover:bg-[#F8F7F4]">
                        <td className="max-w-md px-5 py-4 align-top">
                          <p className="text-sm font-semibold text-[#1E293B]">{item.title}</p>
                          {item.content && (
                            <p className="mt-1 line-clamp-2 text-xs leading-5 text-[#64748B]">
                              {item.content}
                            </p>
                          )}
                          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                            {item.image && (
                              <a
                                href={item.image}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex max-w-full items-center gap-1.5 text-xs font-medium text-[#701F32] hover:underline"
                              >
                                <Image size={13} className="shrink-0" aria-hidden="true" />
                                <span className="truncate">{getFileName(item.image)}</span>
                              </a>
                            )}
                            {item.registerLink && (
                              <a
                                href={item.registerLink}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex max-w-xs items-center gap-1.5 text-xs font-medium text-[#4B5563] hover:text-[#701F32] hover:underline"
                              >
                                <Link2 size={13} className="shrink-0" aria-hidden="true" />
                                <span className="truncate">Registration Link</span>
                              </a>
                            )}
                          </div>
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 align-top text-sm text-[#4B5563]">
                          <p className="font-medium text-[#1E293B]">{item.date || '—'}</p>
                          <p className="mt-0.5 text-xs text-[#64748B]">{item.time || '—'}</p>
                        </td>
                        <td className="px-5 py-4 align-top text-sm text-[#4B5563]">
                          {item.venue || '—'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 align-top text-sm text-[#4B5563]">
                          {item.organizer || '—'}
                        </td>
                        <td className="whitespace-nowrap px-5 py-4 text-right align-top">
                          <div className="inline-flex items-center justify-end gap-2">
                            <button
                              type="button"
                              onClick={() => handleEditOpen(item)}
                              title="Edit event"
                              aria-label={`Edit ${item.title}`}
                              className="inline-flex items-center gap-1.5 rounded-md border border-[#701F32] bg-white px-3 py-1.5 text-xs font-semibold text-[#701F32] transition-colors hover:bg-[#701F32] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                            >
                              <Pencil size={14} aria-hidden="true" />
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteEvent(item._id)}
                              title="Delete event"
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
                            <CalendarDays size={20} strokeWidth={1.8} aria-hidden="true" />
                          </span>
                          <p className="text-sm font-semibold text-[#1E293B]">No Events</p>
                          <p className="text-xs text-[#64748B]">
                            There are no campus events to display right now.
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
              aria-labelledby="edit-event-heading"
              className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-lg border border-[#E5E0D8] bg-white p-6 shadow-md"
            >
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-[#E5E0D8] pb-4">
                <div>
                  <h2 id="edit-event-heading" className="text-lg font-semibold text-[#1E293B]">
                    Edit Event
                  </h2>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    Update the event details below.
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
                  <label htmlFor="edit-event-title" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Event Title
                  </label>
                  <input
                    id="edit-event-title"
                    type='text'
                    placeholder='Enter title'
                    onChange={(e)=>setTitle(e.target.value)}
                    value={title}
                    className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div>
                  <label htmlFor="edit-event-content" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Description
                  </label>
                  <textarea
                    id="edit-event-content"
                    rows={3}
                    placeholder='Enter Content'
                    onChange={(e)=>setContent(e.target.value)}
                    value={content}
                    className="w-full resize-y rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm leading-6 text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="edit-event-date" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Date
                    </label>
                    <input
                      id="edit-event-date"
                      type='date'
                      onChange={(e)=>setDate(e.target.value)}
                      value={date}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="edit-event-time" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Time
                    </label>
                    <input
                      id="edit-event-time"
                      type='text'
                      placeholder='Enter time'
                      onChange={(e)=>setTime(e.target.value)}
                      value={time}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="edit-event-venue" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Venue
                    </label>
                    <input
                      id="edit-event-venue"
                      type='text'
                      placeholder='Enter venue'
                      onChange={(e)=>setVenue(e.target.value)}
                      value={venue}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                    />
                  </div>

                  <div>
                    <label htmlFor="edit-event-organizer" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                      Organizer
                    </label>
                    <input
                      id="edit-event-organizer"
                      type='text'
                      placeholder='Enter organizer'
                      onChange={(e)=>setOrganizer(e.target.value)}
                      value={organizer}
                      className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="edit-event-register-link" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Registration Link
                  </label>
                  <input
                    id="edit-event-register-link"
                    type='text'
                    placeholder='Enter register link'
                    onChange={(e)=>setRegisterLink(e.target.value)}
                    value={registerLink}
                    className="w-full rounded-md border border-[#E5E0D8] bg-white px-3.5 py-2.5 text-sm text-[#1E293B] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                </div>

                <div>
                  <label htmlFor="edit-event-image" className="mb-1.5 block text-sm font-medium text-[#1E293B]">
                    Event Poster
                  </label>
                  <input
                    id="edit-event-image"
                    type="file"
                    ref={fileInputRef}
                    accept=".jpg,.jpeg,.png,.webp"
                    onChange={(e)=>setImage(e.target.files[0])}
                    className="block w-full rounded-md border border-[#E5E0D8] bg-[#F8F7F4] text-sm text-[#4B5563] file:mr-3 file:border-0 file:border-r file:border-[#E5E0D8] file:bg-white file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-[#701F32] hover:file:bg-[#F8F7F4] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/15"
                  />
                  <p className="mt-1.5 text-xs text-[#64748B]">
                    Accepted formats: JPG, JPEG, PNG, WebP.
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

export default ManageEvent
