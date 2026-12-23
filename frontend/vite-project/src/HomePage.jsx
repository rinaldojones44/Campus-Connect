import SideBar from './Layout/SideBar'
import NavBar from './Layout/NavBar'
import MainContent from './Layout/MainContent'
import { useContext } from 'react'
import AuthContext from './Components/AuthContext'

const HomePage = () => {

  const {user} = useContext(AuthContext)

  return (
    <div className="relative min-h-screen bg-[#F8F7F4]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      />

      <NavBar />

      <div className="mx-auto flex w-full max-w-[1500px]">

       {user?.role !== 'admin' && user?.hasSidebarAccess && <SideBar />}
      
        <MainContent />
      </div>
    </div>
  )
}

export default HomePage
