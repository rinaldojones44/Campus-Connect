import React from 'react'
import { useState , useContext , useEffect } from 'react'
import ProfileContext from './ProfileContext'
import { useLocation } from 'react-router-dom'
import OtpContext from '../Otp Verification/OtpContext'
import { useNavigate } from 'react-router-dom'
import { CalendarDays, Droplet, GraduationCap, LockKeyhole, Mail, MapPin, Phone, UserRound } from 'lucide-react'


const CreateProfile = () => {

    const[name,setName] = useState("")
    const[email,setEmail] = useState("")
    const[department,setDepartment] = useState("")
    const[registerNumber,setRegisterNumber]=useState("")
    const[dateOfBirth , setDataOfBirth]=useState("")
    const[batch,setBatch] = useState("")
    const[degreeQualification,setDegreeQualification] = useState("")
    const[phoneNumber,setPhoneNumber] = useState("")
    const[bloodGroup,setBloodGroup] = useState("")
    const[address,setAddress] = useState("")

    const {loginDetails , getUser , createProfessorProfile , createStudentProfile } = useContext(ProfileContext)
    const userRole = loginDetails?.role || ""
     

    const location = useLocation()

   

   const receivedData = location.state 


    useEffect(()=>{
        getUser()
         
    },[])

   
    useEffect(()=>{
       

        setName(loginDetails?.name || "" )
        setEmail(loginDetails?.email || "" )
        setDepartment(loginDetails?.department  || "")
        setRegisterNumber(loginDetails?.registerNumber || "")
        
        
    },[loginDetails])

useEffect(()=>{

  if(receivedData){
     setDegreeQualification(receivedData.degreeQualification || "")
     setBatch(receivedData.batch||"")
     setRegisterNumber(receivedData.registerNumber|| "")
     setDataOfBirth(receivedData.dateOfBirth || "")
     setBloodGroup(receivedData.bloodGroup || "")
     setPhoneNumber(receivedData.phoneNumber || "")
     setAddress(receivedData.address)
  }
     
  },[receivedData])

  // console.log(receivedData)

  const handleSubmit = async(e)=>{

     e.preventDefault()
      const data ={

        name,
        email,
        department,
        registerNumber,
        dateOfBirth,
        batch,
        degreeQualification,
        bloodGroup,
        phoneNumber,
        address


      }
     
      if(loginDetails.role==="professor"){
      await createProfessorProfile(data,receivedData)
      }

      if(loginDetails.role==="student"){
        await createStudentProfile (data,receivedData)
      }

    

      resetForm()
}



const resetForm = ()=>{

    setName("")
    setEmail("")
    setDepartment("")
    setBatch("")
    setDataOfBirth("")
    setRegisterNumber("")
    setDegreeQualification("")
    setBloodGroup("")
    setPhoneNumber("")
    setAddress("")
}
  return (
    <main className="min-h-screen bg-[#F8F7F4] px-4 py-6 text-[#252525] sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6 flex items-center gap-3">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-[#F2E5E8] text-[#701F32]">
            <UserRound size={23} strokeWidth={2} aria-hidden="true" />
          </span>
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-[#252525] sm:text-4xl">
              {receivedData ? 'Update Profile' : 'Create Profile'}
            </h1>
            <p className="mt-1 text-sm text-[#6B7280] sm:text-base">Manage your personal information.</p>
          </div>
        </header>

        <section className="rounded-2xl border border-[#E5E0D8] bg-white p-5 shadow-sm sm:p-7">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="profile-name" className="mb-2 block text-sm font-medium text-[#252525]">Name</label>
                <input
                  id="profile-name"
                  onChange={(e)=>setName(e.target.value)}
                  placeholder="Name"
                  value={name}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                />
              </div>

              <div>
                <label htmlFor="profile-email" className="mb-2 block text-sm font-medium text-[#252525]">Email</label>
                <div className="relative">
                  <Mail size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#701F32]" aria-hidden="true" />
                  <input
                    id="profile-email"
                    onChange={(e)=>setEmail(e.target.value)}
                    placeholder="Email"
                    value={email}
                    type="email"
                    className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white pl-9 pr-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="profile-department" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <GraduationCap size={16} className="text-[#701F32]" aria-hidden="true" /> Department
                </label>
                <select
                  id="profile-department"
                  value={department}
                  onChange={(e)=>setDepartment(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                >
                  <option> Department</option>
                  <option>B.com</option>
                  <option>BBA</option>
                  <option>BCA</option>
                  <option>B.A .Tamil</option>
                  <option>B.A .English</option>
                  <option>Bsc .Computer Science</option>
                  <option>Bsc .Maths</option>
                  <option>Bsc .Physics</option>
                  <option>Bsc .Chemistry</option>
                  <option>Bsc .Zoology</option>
                  <option>Bsc .Botany </option>
                  <option>MCA</option>
                  <option>MBA</option>
                  <option>M.A .Tamil</option>
                  <option>M.A .English</option>
                  <option>M.com</option>
                  <option>Msc .Computer Science</option>
                  <option>Msc .Maths</option>
                  <option>Msc .Botany</option>
                  <option>Msc .Chemistry</option>
                  <option>Msc .Zoology</option>
                  <option>Msc .Physics</option>
                </select>
              </div>

              <div>
                <label htmlFor="profile-register-number" className="mb-2 block text-sm font-medium text-[#252525]">Register Number</label>
                <input
                  id="profile-register-number"
                  placeholder="Register Number"
                  onChange={(e)=>setRegisterNumber(e.target.value)}
                  value={registerNumber}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                />
              </div>

              <div>
                <label htmlFor="profile-date-of-birth" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <CalendarDays size={16} className="text-[#701F32]" aria-hidden="true" /> Date Of Birth
                </label>
                <input
                  id="profile-date-of-birth"
                  placeholder="Date of Birth"
                  onChange={(e)=>setDataOfBirth(e.target.value)}
                  type='Date'
                  value={dateOfBirth}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                />
              </div>

              <div>
                <label htmlFor="profile-blood-group" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <Droplet size={16} className="text-[#701F32]" aria-hidden="true" /> Blood Group
                </label>
                <select
                  id="profile-blood-group"
                  onChange={(e)=>setBloodGroup(e.target.value)}
                  value={bloodGroup}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                >
                  <option>Blood Group</option>
                  <option>A+</option>
                  <option>A-</option>
                  <option>B+</option>
                  <option>AB+</option>
                  <option>AB-</option>
                  <option>O+</option>
                  <option>O-</option>
                </select>
              </div>

              <div>
                <label htmlFor="profile-batch" className="mb-2 block text-sm font-medium text-[#252525]">Batch</label>
                {userRole === "student" && (
                  <input
                    id="profile-batch"
                    placeholder="Batch (ex:2023-2026)"
                    onChange={(e)=>setBatch(e.target.value)}
                    value={batch}
                    className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  />
                )}
              </div>

              {userRole === "professor" && (
                <div>
                  <label htmlFor="profile-degree" className="mb-2 block text-sm font-medium text-[#252525]">Degree Qualification</label>
                  <input
                    id="profile-degree"
                    onChange={(e)=>setDegreeQualification(e.target.value)}
                    placeholder="Degree qualification"
                    value={degreeQualification}
                    className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                  />
                </div>
              )}

              <div>
                <label htmlFor="profile-phone" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <Phone size={16} className="text-[#701F32]" aria-hidden="true" /> Phone Number
                </label>
                <input
                  id="profile-phone"
                  onChange={(e)=>setPhoneNumber(e.target.value)}
                  placeholder="Phone Number"
                  value={phoneNumber}
                  className="h-11 w-full rounded-lg border border-[#E5E0D8] bg-white px-3 text-sm text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="profile-address" className="mb-2 flex items-center gap-2 text-sm font-medium text-[#252525]">
                  <MapPin size={16} className="text-[#701F32]" aria-hidden="true" /> Address
                </label>
                <textarea
                  id="profile-address"
                  onChange={(e)=>setAddress(e.target.value)}
                  placeholder="Address"
                  value={address}
                  className="min-h-28 w-full resize-y rounded-lg border border-[#E5E0D8] bg-white px-3 py-3 text-sm leading-6 text-[#252525] placeholder:text-[#9CA3AF] focus:border-[#701F32] focus:outline-none focus:ring-2 focus:ring-[#701F32]/10"
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-[#E5E0D8] pt-5 sm:flex-row sm:justify-end">
              <button
                onClick={handlePassword}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#701F32] bg-white px-4 py-2.5 text-sm font-medium text-[#701F32] transition-colors hover:bg-[#F8F7F4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
              >
                <LockKeyhole size={15} aria-hidden="true" />
                Update Password
              </button>
              <button
                type='submit'
                className="inline-flex items-center justify-center rounded-lg bg-[#701F32] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#581827] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#701F32]"
              >
                {receivedData ? "Update Profile" : "Create Profile"}
              </button>
            </div>
          </form>
        </section>
      </div>
    </main>
  )
}

export default CreateProfile