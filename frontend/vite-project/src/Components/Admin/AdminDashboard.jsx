import { useContext } from 'react'
import { GraduationCap, LayoutDashboard, Users, BriefcaseBusiness, ShieldCheck, Database, Activity, LogOut, MegaphoneIcon, CalendarDays, BookOpen } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import AuthContext from '../AuthContext'



const adminSections = [
  {label:'Dashboards' , icon:LayoutDashboard,to:'/adminHome'},
  { label: 'Students', icon: Users,to:'/studentData' },
  { label: 'Professors', icon: BriefcaseBusiness, to:'/professorData' },
  { label: 'Manage Roles', icon: ShieldCheck , to:'/manageRoles'  },
  { label: 'Import Data', icon: Database, to: '/importData' },
  { label: 'Manage Announcement', icon: MegaphoneIcon,  to: '/manageAnnouncement'  },
  { label: 'Manage Event', icon: CalendarDays, to: '/manageEvent' },
  { label: 'Manage Study Material', icon: BookOpen, to: '/manageStudyMaterial' },
]

const navigationItemClass =
  'flex min-h-11 items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-150 sm:px-3.5'

const AdminDashboard = ({ children }) => {
  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()
  
   
const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="admin-dashboard flex h-screen min-h-screen overflow-hidden bg-[#FAF8F5] text-[#1E293B]">
      <aside className="flex h-screen min-h-[100dvh] w-[72px] shrink-0 flex-col border-r border-white/10 bg-[#701F32] px-2.5 py-5 sm:w-[250px] sm:px-4 sm:py-6">
        <div className="mb-9 flex items-center justify-center gap-3 px-1 sm:justify-start sm:px-2">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#C5A059] text-[#701F32]">
            <GraduationCap size={21} strokeWidth={2} aria-hidden="true" />
          </span>
          <span className="hidden text-[15px] font-semibold tracking-[-0.02em] text-[#C5A059] sm:block">
            Campus Connect
          </span>
        </div>

        <p className="mb-3 hidden px-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55 sm:block">
          Admin Panel
        </p>

        <nav className="flex flex-col gap-1" aria-label="Admin navigation">
          {adminSections.map(({ label, icon: Icon, to }) => {
            const content = ({ isActive = false } = {}) => (
              <>
                <Icon
                  size={19}
                  strokeWidth={1.8}
                  className={`shrink-0 ${isActive ? 'text-[#C5A059]' : 'text-white/65'}`}
                  aria-hidden="true"
                />
                <span className="hidden sm:inline">{label}</span>
              </>
            )

            return to ? (
              <NavLink
                key={label}
                to={to}
                aria-label={label}
                title={label}
                className={({ isActive }) =>
                  `${navigationItemClass} ${
                    isActive
                      ? 'bg-[#922B40] font-medium text-white ring-1 ring-[#C5A059]/50'
                      : 'text-white/80 hover:bg-white/10 hover:text-white'
                  } focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]`
                }
              >
                {content}
              </NavLink>
            ) : (
              <div
                key={label}
                className={`${navigationItemClass} text-white/80 hover:bg-white/10 hover:text-white`}
                aria-label={label}
                title={label}
              >
                {content()}
              </div>
            )
          })}
        </nav>

        <button
          type="button"
          onClick={handleLogout}
          aria-label="Logout"
          className={`${navigationItemClass} mt-auto text-white/80 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C5A059]`}
        >
          <LogOut size={19} strokeWidth={1.8} className="shrink-0 text-white/65" aria-hidden="true" />
          <span className="hidden sm:inline">Logout</span>
        </button>

          
       
      </aside>

         {/* <AdminHome/> */}

     
      <main className="h-screen min-w-0 flex-1 overflow-y-auto bg-[#FAF8F5]" aria-label="Admin workspace">
        {children}
      </main>

     
    </div>

   
  )

  
}

export default AdminDashboard