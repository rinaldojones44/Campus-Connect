import React from 'react'

import { CircleCheck, CircleX } from 'lucide-react'
import { Toaster } from 'react-hot-toast'

import { BrowserRouter , Routes , Route ,Navigate } from 'react-router-dom'
import HomePage from './HomePage'
import Announcement from './Components/Announcement/Announcement'
import Event from './Components/Event/Event'
import Login from './Components/Login'
import Register from './Components/Register'
import UploadStudyMaterials from './Components/Material/UploadStudyMaterials'
import Material from './Components/Material/Material'
import Attendance from './Components/Attendence/Attendance'
import Profile from './Components/Profile/Profile'
import CreateProfile from './Components/Profile/CreateProfile'
import AttendanceDashboard from './Components/Attendence/AttendanceDashboard'
import AdminImportData from './Components/Admin/AdminImportData'
import AdminManageRoles from './Components/Admin/AdminManageRoles'
import StudentData from './Components/Admin/StudentData'
import CourseStatus from './Components/Admin/CourseStatus'
import ProfessorData from './Components/Admin/ProfessorData'
import AdminHome from './Components/Admin/AdminHome'
import OtpVerification from './Components/Otp Verification/OtpVerification'
import PasswordChange from './Components/Profile/PasswordChange.jsx'
import ManageAnnouncement from './Components/Admin/ManageAnnouncement.jsx'
import ManageEvent from './Components/Admin/ManageEvent.jsx'
import ManageStudyMaterial from './Components/Admin/ManageStudyMaterial.jsx'


import AnnouncementProvider from './Components/Announcement/AnnouncementProvider'
import EventProvider from './Components/Event/EventProvider'
import AuthProvider from './Components/AuthProvider'
import MaterialProvider from './Components/Material/MaterialProvider'
import AttendanceProvider from './Components/Attendence/AttendanceProvider'
import ProfileProvider from './Components/Profile/ProfileProvider'
import AdminProvider from './Components/Admin/AdminProvider'
import OtpProvider from './Components/Otp Verification/OtpProvider'
import SideBar from './Layout/SideBar.jsx'


const App = () => {
  return (
    <div>
    
    <BrowserRouter>
    <OtpProvider>
    <AdminProvider>
    <ProfileProvider>
    <AttendanceProvider>
    <AuthProvider>
    <MaterialProvider>
    <EventProvider>
    <AnnouncementProvider>

         <Routes>
            <Route path="/" element={<Navigate to="/home"  />} />
             <Route path='/home' element={<HomePage/>} />
             <Route path='/announcement' element={<Announcement/>} />
             <Route path='/event' element={<Event/>}/>
             <Route path='/login' element={<Login/>}/>
             <Route path='/register' element={<Register/>}/>
             <Route path='/uploadMaterial' element={<UploadStudyMaterials/>}/>
             <Route path='/material' element={<Material/>}/>
             <Route path='/attendance' element={<Attendance/>}/>
             <Route path='/profile' element={<Profile/>}/>
             <Route path='/createProfile' element={<CreateProfile/>}/>
             <Route path='/attendanceDashboard' element={<AttendanceDashboard/>}/>
             <Route path='/admin' element={<Navigate to="/adminHome" replace />} />
             <Route path='/dataImport' element={<AdminImportData/>}/>
             <Route path='/importData' element={<AdminImportData/>}/>
             <Route path='/manageRoles' element={<AdminManageRoles/>}/>
             <Route path='/studentData' element={<StudentData/>}/>
             <Route path='/courseStatus' element={<CourseStatus/>}/>
             <Route path='/professorData' element={<ProfessorData/>}/>
             <Route path='/adminHome' element={<AdminHome/>}/>
             <Route path='/otp' element={<OtpVerification/>}/>
             <Route path='/passwordChange' element={<PasswordChange/>}/>
             <Route path='/manageAnnouncement' element={<ManageAnnouncement/>}/>
             <Route path='/manageEvent' element={<ManageEvent/>}/>
             <Route path='/manageStudyMaterial' element={<ManageStudyMaterial/>}/>
           
         </Routes>
      
      </AnnouncementProvider>
      </EventProvider>
      </MaterialProvider>
      </AuthProvider>
      </AttendanceProvider>
      </ProfileProvider>
      </AdminProvider>
      </OtpProvider>
    
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#FFFFFF',
            color: '#252525',
            border: '1px solid #E5E0D8',
            borderRadius: '12px',
            padding: '14px 16px',
            fontFamily: 'inherit',
            fontSize: '14px',
            boxShadow: '0 4px 14px rgba(37, 37, 37, 0.08)',
            maxWidth: 'calc(100vw - 32px)',
          },
          success: {
            icon: <CircleCheck size={18} color="#15803D" aria-hidden="true" />,
            style: { borderLeft: '3px solid #15803D' },
          },
          error: {
            duration: 4500,
            icon: <CircleX size={18} color="#DC2626" aria-hidden="true" />,
            style: { borderLeft: '3px solid #DC2626' },
          },
        }}
      />
      </BrowserRouter>
      

      


     </div>

  )
}

export default App