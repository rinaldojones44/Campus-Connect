import { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'
import AuthContext from '../Components/AuthContext'
import Icon from '../Components/Icon'



const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U'

const navItemClass = ({ isActive }) =>
  [
    'group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
    isActive
      ? 'bg-[#8B394D] text-white'
      : 'text-white/80 hover:bg-white/10 hover:text-white',
  ].join(' ')

const iconClass = ({ isActive }) =>
  [
    'grid size-8 shrink-0 place-items-center rounded-lg transition-colors',
    isActive
      ? 'text-white'
      : 'text-white/70 group-hover:text-white',
  ].join(' ')

  
const SideBar = () => {
  const { user, loading } = useContext(AuthContext)
  

  const professorLinks = [
    { to: '/home', label: 'Dashboard', icon: 'home', end: true },
    { to: '/announcement', label: 'Announcements', icon: 'megaphone' },
    { to: '/event', label: 'Events', icon: 'calendar' },
    { to: '/uploadMaterial', label: 'Study Materials', icon: 'upload' },
    { to: '/attendance', label: 'Attendance', icon: 'clipboardCheck' },
    { to: '/profile', label: 'My Profile', icon: 'user' },
  ]

  const studentLinks = [
    { to: '/home', label: 'Dashboard', icon: 'home', end: true },
    { to: '/profile', label: 'My Profile', icon: 'user' },
    { to: '/material', label: 'Study Materials', icon: 'bookOpen' },
    { label: 'Fee Payment', icon: 'creditCard', soon: true },
    { to: '/attendanceDashboard', label: 'Attendance', icon: 'clipboardCheck' },
  ]

  const links = user?.role === 'professor' ? professorLinks : studentLinks

  return (
    <aside className="sticky top-16 hidden h-[calc(100dvh-4rem)] w-56 shrink-0 flex-col overflow-y-auto border-r border-white/10 bg-[#701F32] px-4 py-5 lg:flex xl:w-60">
      <div className="mb-5 flex items-center gap-2.5 px-2 text-white">
        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white/10">
          <Icon name="graduationCap" size={19} />
        </span>
        <span className="text-sm font-semibold tracking-wide">Campus Connect</span>
      </div>
      {loading ? (
        <div className="space-y-3 px-1">
          <div className="h-16 rounded-lg bg-white/10" />
          <div className="h-4 w-24 rounded bg-white/10" />
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="h-10 rounded-lg bg-white/10" />
          ))}
        </div>
      ) : user ? (
        <>
          <div className="mb-5 border-b border-white/15 px-2 pb-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-white/15 text-xs font-semibold text-white">
                {getInitials(user.name)}
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-semibold text-white">{user.name}</p>
                <p className="mt-0.5 text-xs capitalize text-white/70">
                  {user.role === 'professor' ? 'Faculty' : 'Student'}
                </p>
              </div>
            </div>
            {user.department && (
              <p className="mt-3 truncate text-xs text-white/70">
                {user.department}
              </p>
            )}
          </div>

          <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/60">
            Workspace
          </p>

          <nav className="flex flex-col gap-1" aria-label="Workspace navigation">
            {links.map((link) =>
              link.soon ? (
                <div
                  key={link.label}
                  className="flex cursor-not-allowed items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white/40"
                  title="Coming soon"
                >
                  <span className="grid size-8 shrink-0 place-items-center text-white/40">
                    <Icon name={link.icon} size={17} />
                  </span>
                  <span className="flex-1">{link.label}</span>
                  <span className="rounded-full bg-white/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-white/50">
                    Soon
                  </span>
                </div>
              ) : (
                <NavLink key={link.to} to={link.to} end={link.end} className={navItemClass}>
                  {({ isActive }) => (
                    <>
                      <span className={iconClass({ isActive })}>
                        <Icon name={link.icon} size={17} />
                      </span>
                      <span className="flex-1">{link.label}</span>
                      <Icon
                        name="chevronRight"
                        size={14}
                        className={`transition-opacity ${
                          isActive ? 'opacity-60' : 'opacity-0 group-hover:opacity-40'
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              )
            )}
          </nav>
        </>
      ) : (
        <>
          <div className="rounded-lg border border-white/15 p-4 text-white">
            <span className="grid size-9 place-items-center rounded-lg bg-white/10">
              <Icon name="graduationCap" size={19} />
            </span>
            <p className="mt-3 text-sm font-semibold">
              Campus Connect
            </p>
            <p className="mt-1 text-xs leading-5 text-white/70">
              Sign in to access your campus resources.
            </p>
            <Link
              to="/login"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-[#701F32] transition-colors hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Sign in
              <Icon name="arrowRight" size={15} />
            </Link>
            <Link
              to="/register"
              className="mt-2 inline-flex w-full items-center justify-center rounded-lg border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Create account
            </Link>
          </div>
        </>
      )}
    </aside>
  )
}

export default SideBar
