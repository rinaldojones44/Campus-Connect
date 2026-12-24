import { useContext } from 'react'
import { Link } from 'react-router-dom'
import AnnouncementContext from '../Components/Announcement/AnnouncementContext'
import EventContext from '../Components/Event/EventContext'
import AuthContext from '../Components/AuthContext'
import Icon from '../Components/Icon'

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const formatDate = (value) => {
  if (!value) return ''
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ''

  const now = new Date()
  const diffDays = Math.floor((now - date) / (1000 * 60 * 60 * 24))

  if (diffDays === 0) return 'Today'
  if (diffDays === 1) return 'Yesterday'
  if (diffDays > 1 && diffDays < 7) return `${diffDays} days ago`

  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    ...(date.getFullYear() !== now.getFullYear() ? { year: 'numeric' } : {}),
  })
}

const getDateParts = (value) => {
  if (!value) return null
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return null
  return {
    month: MONTHS[date.getMonth()],
    day: String(date.getDate()).padStart(2, '0'),
  }
}

const SectionHeading = ({ icon, title, description, action }) => (
  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
    <div className="flex items-center gap-3">
      <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F2E5E8] text-[#701F32]">
        <Icon name={icon} size={18} />
      </span>
      <div>
        <h2 className="text-lg font-semibold text-[#252525]">{title}</h2>
        <p className="mt-0.5 text-sm text-[#6B7280]">{description}</p>
      </div>
    </div>
    {action}
  </div>
)

const EmptyState = ({ icon, title, description, action }) => (
  <div className="rounded-xl border border-dashed border-[#E5E0D8] bg-white px-6 py-10 text-center">
    <span className="mx-auto grid size-11 place-items-center rounded-lg bg-[#F2E5E8] text-[#701F32]">
      <Icon name={icon} size={21} />
    </span>
    <p className="mt-3 text-sm font-semibold text-[#252525]">{title}</p>
    <p className="mx-auto mt-1 max-w-sm text-sm leading-5 text-[#6B7280]">{description}</p>
    {action && <div className="mt-4">{action}</div>}
  </div>
)

const MainContent = () => {
  const { user } = useContext(AuthContext)
  const { announcement = [] } = useContext(AnnouncementContext)
  const { event = [] } = useContext(EventContext)

  const isProfessor = user?.role === 'professor'
  const firstName = user?.name?.split(' ').filter(Boolean)[0]

  const primaryAction = !user
    ? { to: '/register', label: 'Create your account', icon: 'user' }
    : isProfessor
      ? { to: '/announcement', label: 'Create announcement', icon: 'megaphone' }
      : { to: '/material', label: 'Browse materials', icon: 'bookOpen' }

  const stats = [
    {
      label: 'Announcements',
      value: announcement.length,
      hint: 'Campus updates',
      icon: 'megaphone',
      tile: 'bg-[#F2E5E8] text-[#701F32]',
    },
    {
      label: 'Events',
      value: event.length,
      hint: 'Open to join',
      icon: 'calendar',
      tile: 'bg-[#F2E5E8] text-[#701F32]',
    },
    {
      label: 'Portal access',
      value: user ? (isProfessor ? 'Faculty' : 'Student') : 'Guest',
      hint: user ? 'Verified account' : 'Sign in to unlock',
      icon: 'shield',
      tile: 'bg-[#F2E5E8] text-[#701F32]',
      small: true,
    },
  ]

  return (
    <main className="min-w-0 flex-1 bg-[#F8F7F4] px-4 py-6 sm:px-6 lg:px-8 lg:py-7">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 border-b border-[#E5E0D8] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-[#252525]">Dashboard</h1>
            <p className="mt-1 text-sm text-[#6B7280]">
              Welcome back{firstName ? `, ${firstName}` : ''}.
            </p>
            {user && (
              <p className="mt-1 text-xs font-medium text-[#6B7280]">
                {isProfessor ? 'Faculty workspace' : 'Student workspace'}
              </p>
            )}
          </div>
          <div className="flex flex-wrap gap-2">
            <Link
              to={primaryAction.to}
              className="inline-flex items-center gap-2 rounded-lg bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
            >
              <Icon name={primaryAction.icon} size={16} />
              {primaryAction.label}
            </Link>
            {/* <Link
              to="/event"
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5E0D8] bg-white px-4 py-2.5 text-sm font-semibold text-[#701F32] transition-colors hover:bg-[#FDFCFB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
            >
              Explore events
              <Icon name="arrowRight" size={15} />
            </Link> */}
          </div>
        </header>

        {/* Stats */}
        <section className="grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex min-h-24 items-center gap-3 rounded-lg border border-[#E5E0D8] bg-white p-4 shadow-sm"
            >
              <span
                className={`grid size-10 shrink-0 place-items-center rounded-lg ${stat.tile}`}
              >
                <Icon name={stat.icon} size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-xs font-medium text-[#6B7280]">
                  {stat.label}
                </p>
                <p
                  className={`mt-0.5 truncate font-semibold text-[#252525] ${
                    stat.small ? 'text-base' : 'text-xl'
                  }`}
                >
                  {stat.value}
                </p>
                <p className="truncate text-xs text-[#6B7280]">{stat.hint}</p>
              </div>
            </div>
          ))}
        </section>

        {/* Announcements */}
        <section id="announcements">
          <SectionHeading
            icon="megaphone"
            title="Announcements"
            description="The latest updates from around campus"
            action={
              isProfessor && announcement.length > 0 ? (
                <Link
                  to="/announcement"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#701F32] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#701F32]"
                >
                  Manage
                  <Icon name="arrowRight" size={14} />
                </Link>
              ) : (
                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#6B7280] ring-1 ring-[#E5E0D8]">
                  {announcement.length} {announcement.length === 1 ? 'update' : 'updates'}
                </span>
              )
            }
          />

          {announcement.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {announcement.map((item) => (
                <article
                  key={item._id}
                  className="flex h-full flex-col rounded-lg border border-[#E5E0D8] border-t-[3px] border-t-[#701F32] bg-white p-5 shadow-sm"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F2E5E8] text-[#701F32]">
                      <Icon name="megaphone" size={17} />
                    </span>
                    {item.createdAt && (
                      <time className="shrink-0 text-xs text-[#6B7280]">
                        {formatDate(item.createdAt)}
                      </time>
                    )}
                  </div>

                  <h3 className="mt-4 break-words text-base font-semibold leading-6 text-[#252525]">
                    {item.title}
                  </h3>
                  <p className="mt-2 break-words whitespace-pre-wrap text-sm leading-6 text-[#6B7280]">
                    {item.content}
                  </p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D8] pt-4">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#F2E5E8] text-[#701F32]">
                        <Icon name="user" size={15} />
                      </span>
                      <div className="min-w-0 leading-tight">
                        <p className="break-words text-sm font-medium text-[#252525]">
                          {item.author || 'Campus office'}
                        </p>
                        <p className="mt-0.5 text-xs text-[#6B7280]">
                          Posted by
                        </p>
                      </div>
                    </div>

                    {item.file && (
                      <a
                        href={item.file}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-[#E5E0D8] px-3 py-2 text-xs font-medium text-[#701F32] transition-colors hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#701F32]"
                      >
                        <Icon name="paperclip" size={14} />
                        View Attachment
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="megaphone"
              title="No announcements yet"
              description={
                isProfessor
                  ? 'Publish your first announcement to keep students informed about what matters.'
                  : 'Campus updates will show up here as soon as they are posted. Check back soon.'
              }
              action={
                isProfessor ? (
                  <Link
                    to="/announcement"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                  >
                    <Icon name="plus" size={14} />
                    Create announcement
                  </Link>
                ) : null
              }
            />
          )}
        </section>

        {/* Events */}
        <section id="events">
          <SectionHeading
            icon="calendar"
            title="Upcoming events"
            description="Things happening around your campus"
            action={
              isProfessor && event.length > 0 ? (
                <Link
                  to="/event"
                  className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#701F32] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#701F32]"
                >
                  Manage
                  <Icon name="arrowRight" size={14} />
                </Link>
              ) : (
                <span className="rounded-full bg-white px-3 py-1.5 text-xs font-medium text-[#6B7280] ring-1 ring-[#E5E0D8]">
                  {event.length} {event.length === 1 ? 'event' : 'events'}
                </span>
              )
            }
          />

          {event.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {event.map((item) => {
                const dateParts = getDateParts(item.date)

                return (
                  <article
                    key={item._id}
                    className="flex h-full flex-col overflow-hidden rounded-lg border border-[#E5E0D8] bg-white shadow-sm"
                  >
                    <div className="flex h-48 w-full shrink-0 items-center justify-center bg-[#F8F7F4]">
                      {item.image ? (
                        <img src={item.image} alt={`${item.title} event poster`} className="h-full w-full object-contain" />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#701F32]">
                          <Icon name="calendar" size={30} />
                          <span className="text-sm font-medium">Campus Event</span>
                        </div>
                      )}
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col p-5">
                      <p className="text-xs font-semibold text-[#701F32]">
                        {dateParts ? `${dateParts.month} ${dateParts.day}` : item.date || 'Date TBA'}
                      </p>
                      <h3 className="mt-1 break-words text-base font-semibold leading-6 text-[#252525]">
                        {item.title}
                      </h3>
                      <p className="mt-2 break-words whitespace-pre-wrap text-sm leading-6 text-[#6B7280]">
                        {item.content}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs font-medium text-[#6B7280]">
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="clock" size={14} className="text-[#701F32]" />
                          {item.time || 'TBA'}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="mapPin" size={14} className="text-[#701F32]" />
                          <span className="break-words">{item.venue || 'TBA'}</span>
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Icon name="users" size={14} className="text-[#701F32]" />
                          <span className="break-words">{item.organizer || 'Campus team'}</span>
                        </span>
                      </div>

                      {item.registerLink && (
                        <a
                          href={item.registerLink}
                          target="_blank"
                          rel="noreferrer"
                          className="mt-auto inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                        >
                          Register Now
                          <Icon name="arrowUpRight" size={13} />
                        </a>
                      )}
                    </div>
                  </article>
                )
              })}
            </div>
          ) : (
            <EmptyState
              icon="calendar"
              title="No events scheduled"
              description={
                isProfessor
                  ? 'Create an event and share the registration link with your students.'
                  : 'There are no upcoming events right now. Check back soon for something new.'
              }
              action={
                isProfessor ? (
                  <Link
                    to="/event"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                  >
                    <Icon name="plus" size={14} />
                    Create event
                  </Link>
                ) : null
              }
            />
          )}
        </section>

        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D8] pt-5 text-xs text-[#6B7280]">
          <p>© {new Date().getFullYear()} Campus Connect. Built for your campus community.</p>
          <p className="inline-flex items-center gap-1.5">
            <Icon name="compass" size={13} />
            Stay curious, stay connected.
          </p>
        </footer>
      </div>
    </main>
  )
}

export default MainContent
