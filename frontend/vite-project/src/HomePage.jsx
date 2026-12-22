import SideBar from './Layout/SideBar'
import NavBar from './Layout/NavBar'
import MainContent from './Layout/MainContent'
import { useContext } from 'react'
import AuthContext from './Components/AuthContext'
import AdminContext from './Components/Admin/AdminContext'

const HomePage = () => {

  const {user} = useContext(AuthContext)
  const{students,professors} = useContext(AdminContext)

console.log("User role:", user?.role)
console.log("User status:", user?.status)
console.log("Not admin:", user?.role !== "admin")
console.log("Is active:", user?.status === "Active")

//   console.log(user)
//   // console.log(user.role)



  console.log(user)
  return (
    <div className="relative min-h-screen bg-[#F8F7F4]">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
      />

      <NavBar />

      <div className="mx-auto flex w-full max-w-[1500px]">

       {user?.role !== 'admin' &&
         user?.registerNumber &&
         (students?.some(student => student.registerNumber === user.registerNumber && student.status === 'Active') ||
           professors?.some(professor => professor.registerNumber === user.registerNumber && professor.status === 'Active')) &&
         <SideBar />}
      
        <MainContent />
      </div>
    </div>
  )
}

export default HomePage
