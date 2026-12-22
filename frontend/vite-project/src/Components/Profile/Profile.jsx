import React, { useEffect } from 'react'
import { Link , useNavigate } from 'react-router-dom'
import { useContext  } from 'react'
import ProfileContext from './ProfileContext'
import OtpContext from '../Otp Verification/OtpContext'
import AuthContext from '../AuthContext'
import {
  Droplet,
  GraduationCap,
  LockKeyhole,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  UserRound,
} from 'lucide-react'


const Profile = () => {

  const{profileData , getUser , getProfessorProfile , getStudentProfile , loginDetails} = useContext(ProfileContext)

  const{requestOtp } = useContext(OtpContext)

  const {user} = useContext(AuthContext)

  const email = user?.email

  

  useEffect(()=>{
    getUser()
  }, [])

  useEffect(()=>{
    if(loginDetails?.role === "professor"){
      getProfessorProfile()
    }
    else if(loginDetails?.role === "student"){
      getStudentProfile()
    }
  }, [loginDetails])



 const navigate = useNavigate()

 const handleEdit = ()=>{

     navigate('/createProfile',{
      state:{
        id:profileData[0]._id,
        registerNumber:profileData[0].registerNumber,
        dateOfBirth:profileData[0].dateOfBirth,
         
        ...(loginDetails?.role==="professor"
          ?{degreeQualification:profileData[0].degreeQualification}
          :{batch:profileData[0].batch}
        ),
        
         bloodGroup:profileData[0].bloodGroup,
        phoneNumber:profileData[0].phoneNumber,
        address:profileData[0].address
      }
     })
 }

//  console.log(profileData)

const handlePassword = async(e)=>{

  e.preventDefault()
 await  requestOtp(email,"password change")

  navigate('/otp',{

           state: {
          email,
          purpose: "password change",
          
           }
        })


}


  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#252525] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
              <UserRound size={23} strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">My Profile</h1>
              <p className="mt-1 text-sm text-[#6B7280] sm:text-base">View and manage your personal and academic information.</p>
            </div>
          </div>
          {profileData.length === 0 && (
            <Link
              to="/createProfile"
              className="inline-flex items-center justify-center rounded-lg bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
            >
              Create Profile
            </Link>
          )}
        </header>

        {profileData.map((profile)=>(
          <div key={profile.user._id} className="space-y-6">
            <section className="overflow-hidden rounded-2xl border border-[#E5E0D8] bg-white shadow-sm">
              <div className="flex h-24 items-center justify-between bg-[#701F32] px-5 text-white sm:px-8">
                <span className="text-sm font-semibold tracking-[0.18em]">CAMPUS CONNECT</span>
                <GraduationCap size={30} strokeWidth={1.8} aria-hidden="true" />
              </div>
              <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="flex min-w-0 items-center gap-4">
                  <span className="grid size-16 shrink-0 place-items-center rounded-full bg-[#F2E5E8] text-2xl font-semibold text-[#701F32] ring-4 ring-white">
                    {profile.name ? profile.name.charAt(0).toUpperCase() : <UserRound size={28} aria-hidden="true" />}
                  </span>
                  <div className="min-w-0">
                    <h2 className="break-words text-xl font-semibold text-[#252525] sm:text-2xl">{profile.name}</h2>
                    <p className="mt-1 break-words text-sm text-[#6B7280]">{profile.department}</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {loginDetails?.role && (
                        <span className="rounded-full bg-[#F8F7F4] px-2.5 py-1 text-xs font-medium capitalize text-[#701F32]">
                          {loginDetails.role}
                        </span>
                      )}
                      <span className="rounded-full bg-[#F8F7F4] px-2.5 py-1 text-xs font-medium text-[#4B5563]">
                        {loginDetails?.role === "professor"
                          ? `Degree: ${profile.degreeQualification}`
                          : `Batch: ${profile.batch}`}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-[#6B7280]">Register number: {profile.registerNumber}</p>
                  </div>
                </div>
                <button
                  onClick={handleEdit}
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#701F32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                >
                  <Pencil size={15} aria-hidden="true" />
                  Update Profile
                </button>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F2E5E8] text-[#701F32]">
                  <GraduationCap size={20} aria-hidden="true" />
                </span>
                <h2 className="text-lg font-semibold text-[#252525]">Academic Information</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl bg-[#FDFCFB] p-4">
                  <p className="text-xs font-medium text-[#6B7280]">Department</p>
                  <p className="mt-1 break-words text-sm font-medium text-[#252525]">{profile.department}</p>
                </div>
                <div className="rounded-xl bg-[#FDFCFB] p-4">
                  <p className="text-xs font-medium text-[#6B7280]">Register number</p>
                  <p className="mt-1 break-words text-sm font-medium text-[#252525]">{profile.registerNumber}</p>
                </div>
                {loginDetails?.role === "professor"
                  ? (
                    <div className="rounded-xl bg-[#FDFCFB] p-4">
                      <p className="text-xs font-medium text-[#6B7280]">Degree qualification</p>
                      <p className="mt-1 break-words text-sm font-medium text-[#252525]">{profile.degreeQualification}</p>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-[#FDFCFB] p-4">
                      <p className="text-xs font-medium text-[#6B7280]">Batch</p>
                      <p className="mt-1 break-words text-sm font-medium text-[#252525]">{profile.batch}</p>
                    </div>
                  )}
                {loginDetails?.role && (
                  <div className="rounded-xl bg-[#FDFCFB] p-4">
                    <p className="text-xs font-medium text-[#6B7280]">Role</p>
                    <p className="mt-1 break-words text-sm font-medium capitalize text-[#252525]">{loginDetails.role}</p>
                  </div>
                )}
              </div>
            </section>

            <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F2E5E8] text-[#701F32]">
                  <UserRound size={19} aria-hidden="true" />
                </span>
                <h2 className="text-lg font-semibold text-[#252525]">Personal Information</h2>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="flex min-w-0 items-start gap-3 rounded-xl bg-[#FDFCFB] p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F8F7F4] text-[#701F32]">
                    <UserRound size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#6B7280]">Full name</p>
                    <p className="mt-1 break-words text-sm font-medium text-[#252525]">{profile.name}</p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3 rounded-xl bg-[#FDFCFB] p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F8F7F4] text-[#701F32]">
                    <Mail size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#6B7280]">Email address</p>
                    <p className="mt-1 break-all text-sm font-medium text-[#252525]">{profile.email}</p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3 rounded-xl bg-[#FDFCFB] p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F8F7F4] text-[#701F32]">
                    <Phone size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#6B7280]">Phone number</p>
                    <p className="mt-1 break-words text-sm font-medium text-[#252525]">{profile.phoneNumber}</p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3 rounded-xl bg-[#FDFCFB] p-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F8F7F4] text-[#701F32]">
                    <Droplet size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#6B7280]">Blood group</p>
                    <p className="mt-1 break-words text-sm font-medium text-[#252525]">{profile.bloodGroup}</p>
                  </div>
                </div>
                <div className="flex min-w-0 items-start gap-3 rounded-xl bg-[#FDFCFB] p-4 sm:col-span-2">
                  <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#F8F7F4] text-[#701F32]">
                    <MapPin size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#6B7280]">Address</p>
                    <p className="mt-1 break-words text-sm font-medium leading-6 text-[#252525]">{profile.address}</p>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-6">
              <div className="mb-5 flex items-center gap-3 border-b border-[#E5E0D8] pb-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#F2E5E8] text-[#701F32]">
                  <ShieldCheck size={20} aria-hidden="true" />
                </span>
                <h2 className="text-lg font-semibold text-[#252525]">Account Security</h2>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h3 className="text-sm font-semibold text-[#252525]">Password</h3>
                  <p className="mt-1 text-sm text-[#6B7280]">Manage your account password securely.</p>
                </div>
                <button
                  onClick={handlePassword}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#701F32] bg-white px-4 py-2.5 text-sm font-medium text-[#701F32] transition-colors hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
                >
                  <LockKeyhole size={15} aria-hidden="true" />
                  Update Password
                </button>
              </div>
            </section>
          </div>
        ))}
      </div>
    </main>
  )
}

export default Profile