import React from 'react'
import { useState } from 'react'
import api from '../Services/app'
import { useNavigate ,  } from 'react-router-dom'
import { useContext } from 'react'
import { Link } from 'react-router-dom'
import OtpContext from './Otp Verification/OtpContext'
import toast from 'react-hot-toast'

const Register = () => {

    const[name , setName] = useState("")
    const[email,setEmail] = useState("")
    const[department,setDepartment]= useState("")
    const[registerNumber , setRegisterNumber] = useState("")
    const[password,setPassword] = useState("")

    const navigate = useNavigate()

    const {requestOtp} = useContext(OtpContext)

    const handleSubmit = async(e)=>{
        e.preventDefault()

        try{
           await api.post("campus/register",{
                name,
                email,
                department,
                registerNumber,
                password
            })
         
         await requestOtp(email , "register")

        resetForm()
         
        navigate('/otp' ,{

           state: {
          email,
          purpose: "register",
          
           }
        })

        

       }
        catch(error){
            toast.error(error.response?.data?.message || "Registration or OTP request failed")
            console.log(error)
        }

    }

    const resetForm=()=>{

        setName("")
        setPassword("")
        setDepartment("")
        setRegisterNumber("")
        setEmail("")
    }

  return (
    <div className="min-h-screen overflow-hidden bg-[#F8F5EF] text-[#292522]">
      <main className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <aside className="relative hidden overflow-hidden bg-[#701F32] px-12 py-12 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#C5A059]/30" />
          <div className="relative">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#C5A059]/60 bg-white/5 text-[#C5A059]">
                <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="text-lg font-semibold tracking-wide">Campus Connect</span>
            </div>
            <p className="mt-16 text-sm font-medium uppercase tracking-[0.24em] text-[#D8BD83]">Find your place here</p>
            <h1 className="mt-5 max-w-lg text-5xl font-semibold leading-tight tracking-tight xl:text-6xl">Your journey<br />starts here.</h1>
            <p className="mt-6 max-w-sm text-lg leading-8 text-white/75">Join your digital campus community.</p>
          </div>
          <div className="relative mt-10 space-y-5">
            {[
              ["Study materials", "Access resources for your courses"],
              ["Attendance", "Stay on top of your academic progress"],
              ["Announcements", "Keep up with campus updates"],
              ["Events", "Discover what is happening on campus"],
            ].map(([title, description], index) => (
              <div key={title} className="flex items-center gap-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#C5A059]/40 bg-white/5 text-[#D8BD83]">
                  {index === 0 && <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true"><path d="M5 4.5h11.5A2.5 2.5 0 0 1 19 7v13H7a2 2 0 0 1-2-2V4.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" /><path d="M5 17.5c0-1.1.9-2 2-2h12M9 8h6m-6 3h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>}
                  {index === 1 && <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.6" /><path d="M8 3v4m8-4v4M4 10h16m-11 4 2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  {index === 2 && <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true"><path d="M18 9a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Zm-8 12h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                  {index === 3 && <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true"><path d="M4 20h16M6 20V8l6-4 6 4v12M9 11h.01M15 11h.01M9 15h.01M15 15h.01M11 20v-3h2v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                </span>
                <div>
                  <p className="text-sm font-semibold">{title}</p>
                  <p className="mt-0.5 text-xs text-white/60">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>

        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
          <div className="w-full max-w-md">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#701F32] text-[#C5A059]">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-semibold text-[#701F32]">Campus Connect</span>
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9A7540]">Join the community</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-[#292522] sm:text-4xl">Create your account</h2>
            <p className="mt-2 text-sm leading-6 text-[#716B63]">A connected campus community starts with you.</p>

            <form onSubmit={handleSubmit} className="mt-7 space-y-4">
              <div>
                <label htmlFor="register-name" className="mb-1.5 block text-sm font-medium text-[#38332F]">Full name</label>
                <input
                  id="register-name"
                  value={name}
                  onChange={(e)=>setName(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                  placeholder="Enter your name"
                />
              </div>
              <div>
                <label htmlFor="register-email" className="mb-1.5 block text-sm font-medium text-[#38332F]">Email address</label>
                <input
                  id="register-email"
                  value={email}
                  type="email"
                  onChange={(e)=>setEmail(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label htmlFor="register-department" className="mb-1.5 block text-sm font-medium text-[#38332F]">Department</label>
                <select
                  id="register-department"
                  value={department}
                  className="h-11 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm text-[#38332F] outline-none transition focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                  placeholder="Select the department"
                  required
                  onChange={(e)=>setDepartment(e.target.value)}>
                    <option value="" disabled>Select the department</option>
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
                    <option>Bsc .Botany</option>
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
                    <option>IT Department</option>
                </select>
              </div>
              <div>
                <label htmlFor="register-number" className="mb-1.5 block text-sm font-medium text-[#38332F]">Register number</label>
                <input
                  id="register-number"
                  value={registerNumber}
                  type="text"
                  onChange={(e)=>setRegisterNumber(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                  placeholder="Enter your register number"
                />
              </div>
              <div>
                <label htmlFor="register-password" className="mb-1.5 block text-sm font-medium text-[#38332F]">Password</label>
                <input
                  id="register-password"
                  value={password}
                  onChange={(e)=>setPassword(e.target.value)}
                  className="h-11 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                  placeholder="Create a password"
                />
              </div>

              <button
                type="submit"
                disabled={!name || !email || !department || !registerNumber || !password}
                className="mt-2 h-12 w-full rounded-lg bg-[#701F32] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#581827] focus:outline-none focus:ring-4 focus:ring-[#701F32]/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Register
              </button>
              <p className="pt-1 text-center text-sm text-[#716B63]">
                Already have an account?{" "}
                <Link to="/login" className="font-semibold text-[#701F32] underline-offset-4 transition hover:text-[#581827] hover:underline">Sign in</Link>
              </p>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Register