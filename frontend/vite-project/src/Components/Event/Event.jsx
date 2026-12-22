import React from 'react'
import { Link } from 'react-router-dom'
import { useContext , useRef } from 'react'
import EventContext from './EventContext'
import { useMemo, useState } from 'react'
import { useEffect } from 'react'
import {
  CalendarDays,
  CalendarPlus,
  Clock3,
  ImagePlus,
  Link2,
  MapPin,
  Pencil,
  Trash2,
  UserRound,
} from 'lucide-react'
import AuthContext from '../AuthContext'

const Event = () => {
 
  const {createEvent,event,deleteEvent,myEvent} = useContext(EventContext)

  const [title,setTitle] = useState("")
  const [content,setContent] = useState("")
  const [date,setDate] = useState("")
  const [time,setTime] = useState("")
  const [venue,setVenue] = useState("")
  const [organizer,setOrganizer] = useState("")
  const [registerLink,setRegisterLink] = useState("")
  const [image,setImage]=useState(null)
  const fileInputRef = useRef(null)

  const [editId,setEditId] = useState(null)

  const {user} = useContext(AuthContext)

  const imagePreview = useMemo(() => image ? URL.createObjectURL(image) : null, [image])
  const editingEvent = event.find((item) => item._id === editId)
  const posterPreview = imagePreview || editingEvent?.image

  useEffect(() => {
    return () => {
      if (imagePreview) URL.revokeObjectURL(imagePreview)
    }
  }, [imagePreview])

  const handleSubmit = async(e)=>{

    e.preventDefault()

    const data = new FormData()

    data.append("title",title)
    data.append("date",date)
    data.append("content",content)
    data.append("time",time)
    data.append("venue",venue)
    data.append("organizer",organizer)
    data.append("registerLink",registerLink)

    if(image){
      data.append("image",image)
    }


    try{
         
    await createEvent(data,editId)
    
    restForm()
      
    }
    catch(error){
      console.log(error)
    }
  }

  const handleEdit= (item)=>{

    setEditId(item._id)
    setTitle(item.title)
    setContent(item.content)
    setTime(item.time)
    setDate(item.date)
    setOrganizer(item.organizer)
    setVenue(item.venue)
    setRegisterLink(item.registerLink)

  }

  const restForm = ()=>{

    setTitle("")
    setContent("")
    setTime("")
    setDate("")
    setOrganizer("")
    setVenue("")
    setRegisterLink("")
    setEditId(null)
    fileInputRef.current.value = ""
  }

  const filteredEvents = myEvent.filter(
    (item) => item.createdBy === user?._id
)
 

  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#252525] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <CalendarDays size={28} className="mt-1 shrink-0 text-[#701F32]" strokeWidth={2} aria-hidden="true" />
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">Events</h1>
              <p className="mt-1 text-sm text-[#6B7280] sm:text-base">Create and manage campus events.</p>
            </div>
          </div>
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm">
            <Link to="/home" className="text-[#6B7280] transition-colors hover:text-[#701F32]">Home</Link>
            <span className="text-[#A3A3A3]" aria-hidden="true">/</span>
            <span className="font-medium text-[#701F32]" aria-current="page">Events</span>
          </nav>
        </header>

        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-6 border-b border-[#E5E0D8] pb-4">
            <h2 className="text-xl font-semibold text-[#252525]">{editId ? 'Edit Event' : 'Create Event'}</h2>
            <p className="mt-1 text-sm text-[#6B7280]">Share the details students need to join.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1.85fr)_minmax(260px,1fr)]">
              <div className="space-y-5">
                <div>
                  <label htmlFor="event-title" className="mb-2 block text-sm font-medium text-[#252525]">Event title</label>
                  <input
                    id="event-title"
                    value={title}
                    onChange={(e)=>setTitle(e.target.value)}
                    placeholder="Enter the event title"
                    className="h-12 w-full rounded-lg border border-[#E5E0D8] bg-white px-4 text-base font-medium text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  />
                </div>

                <div>
                  <label htmlFor="event-content" className="mb-2 block text-sm font-medium text-[#252525]">Description</label>
                  <textarea
                    id="event-content"
                    value={content}
                    onChange={(e)=>setContent(e.target.value)}
                    placeholder="Describe the event and what attendees can expect"
                    rows="6"
                    className="w-full resize-y rounded-lg border border-[#E5E0D8] bg-white px-4 py-3 text-sm leading-6 text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="event-date" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                      <CalendarDays size={16} className="text-[#701F32]" aria-hidden="true" /> Date
                    </label>
                    <input
                      id="event-date"
                      value={date}
                      onChange={(e)=>setDate(e.target.value)}
                      type="date"
                      className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                    />
                  </div>
                  <div>
                    <label htmlFor="event-time" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                      <Clock3 size={16} className="text-[#701F32]" aria-hidden="true" /> Time
                    </label>
                    <input
                      id="event-time"
                      value={time}
                      onChange={(e)=>setTime(e.target.value)}
                      placeholder="e.g. 2:00 PM"
                      className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                    />
                  </div>
                  <div>
                    <label htmlFor="event-venue" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                      <MapPin size={16} className="text-[#701F32]" aria-hidden="true" /> Venue
                    </label>
                    <input
                      id="event-venue"
                      value={venue}
                      onChange={(e)=>setVenue(e.target.value)}
                      placeholder="Event location"
                      className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                    />
                  </div>
                  <div>
                    <label htmlFor="event-organizer" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                      <UserRound size={16} className="text-[#701F32]" aria-hidden="true" /> Organizer
                    </label>
                    <input
                      id="event-organizer"
                      value={organizer}
                      onChange={(e)=>setOrganizer(e.target.value)}
                      placeholder="Organizer name"
                      className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="event-register-link" className="mb-2 block text-sm font-medium text-[#252525]">Registration link</label>
                  <div className="relative">
                    <Link2 size={17} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#701F32]" aria-hidden="true" />
                    <input
                      id="event-register-link"
                      value={registerLink}
                      onChange={(e)=>setRegisterLink(e.target.value)}
                      placeholder="https://"
                      className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white py-2 pl-10 pr-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="event-image" className="mb-2 block text-sm font-medium text-[#252525]">Event poster</label>
                <input
                  id="event-image"
                  className="sr-only"
                  type="file"
                  ref={fileInputRef}
                  accept=".jpg,.jpeg,.png,.webp"
                  onChange={(e)=>setImage(e.target.files[0])}
                />
                <label
                  htmlFor="event-image"
                  className="flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-[#CFC8BE] bg-[#FDFCFB] p-4 text-center transition-colors hover:border-[#701F32] focus-within:ring-2 focus-within:ring-[#701F32]/20"
                >
                  {posterPreview ? (
                    <div className="flex w-full flex-col items-center gap-3">
                      <img src={posterPreview} alt={`${title || 'Event'} poster preview`} className="h-48 w-full rounded-lg bg-[#F8F7F4] object-contain" />
                      <span className="text-sm font-medium text-[#701F32]">{image?.name || 'Current event poster'}</span>
                      <span className="text-xs text-[#6B7280]">Browse Image to replace</span>
                    </div>
                  ) : (
                    <>
                      <ImagePlus size={30} className="mb-3 text-[#701F32]" aria-hidden="true" />
                      <span className="text-sm font-semibold text-[#252525]">Upload Event Poster</span>
                      <span className="mt-1 text-xs text-[#6B7280]">JPG, JPEG, PNG or WebP</span>
                      <span className="mt-4 inline-flex items-center rounded-lg border border-[#E5E0D8] bg-white px-4 py-2 text-sm font-medium text-[#701F32] shadow-sm">
                        Browse Image
                      </span>
                    </>
                  )}
                </label>
              </div>
            </div>

            <div className="flex justify-end border-t border-[#E5E0D8] pt-5">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#701F32] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32] sm:w-auto"
              >
                <CalendarPlus size={16} aria-hidden="true" />
                {editId ? 'Update Event' : 'Publish Event'}
              </button>
            </div>
          </form>
        </section>

        <section className="mt-6 rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-semibold text-[#252525]">Manage Events</h2>
              <p className="mt-1 text-sm text-[#6B7280]">Keep campus event information up to date.</p>
            </div>
            <span className="text-sm text-[#6B7280]">{event.length} {event.length === 1 ? 'event' : 'events'}</span>
          </div>

          {filteredEvents.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {event.map((item)=>(
                <article key={item._id} className="flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E0D8] bg-white shadow-sm">
                  <div className="flex h-48 items-center justify-center bg-[#F8F7F4]">
                    {item.image ? (
                      <img src={item.image} alt={`${item.title} event poster`} className="h-full w-full object-contain" />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[#F8F7F4] text-[#701F32]">
                        <CalendarDays size={30} aria-hidden="true" />
                        <span className="text-sm font-medium">Campus Event</span>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <h3 className="line-clamp-2 text-lg font-semibold leading-6 text-[#252525]">{item.title}</h3>
                    <p className="mt-2 line-clamp-3 min-h-[4.5rem] text-sm leading-6 text-[#6B7280]">{item.content}</p>

                    <div className="mt-4 space-y-2 border-t border-[#E5E0D8] pt-3 text-sm">
                      <p className="flex items-center gap-2 font-medium text-[#701F32]">
                        <CalendarDays size={15} aria-hidden="true" /> {item.date || 'Date not set'}
                      </p>
                      <p className="flex items-center gap-2 text-[#6B7280]">
                        <Clock3 size={15} className="shrink-0 text-[#701F32]" aria-hidden="true" /> {item.time || 'Time not set'}
                      </p>
                      <p className="flex items-center gap-2 text-[#6B7280]">
                        <MapPin size={15} className="shrink-0 text-[#701F32]" aria-hidden="true" /> <span className="truncate">{item.venue || 'Venue not set'}</span>
                      </p>
                      <p className="flex items-center gap-2 text-[#6B7280]">
                        <UserRound size={15} className="shrink-0 text-[#701F32]" aria-hidden="true" /> <span className="truncate">{item.organizer || 'Organizer not set'}</span>
                      </p>
                    </div>

                    {item.registerLink && (
                      <a
                        href={item.registerLink}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 break-all text-xs font-medium text-[#701F32] hover:underline"
                      >
                        {item.registerLink}
                      </a>
                    )}

                    <div className="mt-auto flex gap-2 pt-5">
                      <button
                        type="button"
                        onClick={()=>handleEdit(item)}
                        aria-label={`Edit ${item.title}`}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg border border-[#701F32] px-3 text-sm font-medium text-[#701F32] transition-colors hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#701F32]"
                      >
                        <Pencil size={15} aria-hidden="true" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={()=>deleteEvent(item._id)}
                        aria-label={`Delete ${item.title}`}
                        className="inline-flex h-9 flex-1 items-center justify-center gap-2 rounded-lg bg-[#FEF2F2] px-3 text-sm font-medium text-[#B42318] transition-colors hover:bg-[#FEE2E2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#B42318]"
                      >
                        <Trash2 size={15} aria-hidden="true" /> Delete
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <p className="border-t border-[#E5E0D8] py-8 text-center text-sm text-[#6B7280]">No events have been published yet.</p>
          )}
        </section>
      </div>
    </main>
  )
}

export default Event