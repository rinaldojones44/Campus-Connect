import { useContext, useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import AuthContext from '../Components/AuthContext'
import Icon from '../Components/Icon'
import Logo from '../Components/Logo'
import AdminContext from '../Components/Admin/AdminContext'




const getInitials = (name = '') =>
  name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U'

const navLinkClass = ({ isActive }) =>
  [
    'rounded-xl px-3.5 py-2 text-sm font-semibold transition-colors',
    isActive
      ? 'bg-brand-50 text-brand-700'
      : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900',
  ].join(' ')

const professorLinks = [
  { to: '/home', label: 'Dashboard' },
  { to: '/announcement', label: 'Announcements' },
  { to: '/event', label: 'Events' },
  { to: '/uploadMaterial', label: 'Study Materials' },
  { to: '/attendance', label: 'Attendance' },
]

const adminLinks = [{ to: '/admin', label: 'Admin Dashboard' }]

const studentLinks = [
  { to: '/home', label: 'Dashboard' },
  { to: '/material', label: 'Study Materials' },
  { to: '/attendanceDashboard', label: 'Attendance' },
]

const NavBar = () => {
  const { user, logout, loading } = useContext(AuthContext)
  const{students} = useContext(AdminContext)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  const links =
    user?.role === 'admin'
      ? adminLinks
      : user?.role === 'professor'
        ? professorLinks
        : user?.role === 'student'
          ? studentLinks
          : []
  

  



  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    navigate('/login')
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b shadow-2xs border-[#E5E0D8] bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1500px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-5">
        <Link to="/home" className="flex shrink-0 items-center gap-3">
          <Logo
            size={38}
            className="gap-2.5"
            nameClassName="hidden sm:block"
            textClassName="text-[15px] tracking-tight text-[#252525]"
          />
        </Link>
      
     
     

        <div className="flex items-center gap-2 sm:gap-3">
          {loading ? (
            <div className="hidden h-10 w-36 animate-pulse rounded-full bg-slate-100 sm:block" />
          ) : user ? (

            <>
            {user?.role==="admin" && (
             <div>
                <Link to='/admin' className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">Admin Dashboard</Link>
             </div>
            )}
              <div className="hidden items-center gap-3 rounded-full border border-slate-200 bg-white py-1.5 pl-1.5 pr-4 shadow-sm sm:flex">
                <span className="grid size-8 place-items-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
                  {getInitials(user.name)}
                </span>
                <span className="leading-tight">
                  <span className="block max-w-[140px] truncate text-xs font-bold text-slate-800">
                    {user.name}
                  </span>
                  <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {user.role}
                  </span>
                </span>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="Sign out"
                aria-label="Sign out"
                className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-500 shadow-sm transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
              >
                <Icon name="logout" size={18} />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 sm:inline-flex"
              >
                Sign in
              </Link>
              <Link
                to="/register"
                className="hidden items-center gap-2 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition hover:bg-brand-700 sm:inline-flex"
              >
                Get started
                <Icon name="arrowRight" size={16} />
              </Link>
            </>
          )}

         {students?.some(student => student.registerNumber === user.registerNumber && student.status === 'Active') &&(
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            className="grid size-10 place-items-center rounded-xl border border-slate-200 bg-white text-slate-600 shadow-sm transition hover:bg-slate-50 lg:hidden"
          >
            <Icon name={menuOpen ? 'x' : 'menu'} size={19} />
          </button>
         )}
        </div>
      </div>

      {/* {students?.some(student => student.registerNumber === user.registerNumber && student.status === 'Active')} */}

      {menuOpen &&  (
        <div className="border-t border-slate-200/70 bg-white px-4 pb-5 pt-3 shadow-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={closeMenu}
                end={link.to === '/home'}
                className={({ isActive }) =>
                  [
                    'rounded-xl px-4 py-3 text-sm font-semibold transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  ].join(' ')
                }
              >
                {link.label}
              </NavLink>
            ))}
            {user && user.role !== 'admin' && (
              <NavLink
                to="/profile"
                onClick={closeMenu}
                className={({ isActive }) =>
                  [
                    'rounded-xl px-4 py-3 text-sm font-semibold transition-colors',
                    isActive
                      ? 'bg-brand-50 text-brand-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
                  ].join(' ')
                }
              >
                My profile
              </NavLink>
            )}
          </nav>

          <div className="mt-3 border-t border-slate-100 pt-3">
            {user ? (
              <div className="flex items-center justify-between gap-3 px-1">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-full bg-brand-600 text-[11px] font-bold text-white">
                    {getInitials(user.name)}
                  </span>
                  <div className="leading-tight">
                    <p className="text-sm font-bold text-slate-800">{user.name}</p>
                    <p className="text-[11px] font-medium capitalize text-slate-400">{user.role}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  Sign out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="rounded-xl border border-slate-200 px-4 py-2.5 text-center text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                >
                  Sign in
                </Link>
                <Link
                  to="/register"
                  onClick={closeMenu}
                  className="rounded-xl bg-brand-600 px-4 py-2.5 text-center text-sm font-semibold text-white shadow-lg shadow-brand-600/25"
                >
                  Get started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  )
}

export default NavBar
