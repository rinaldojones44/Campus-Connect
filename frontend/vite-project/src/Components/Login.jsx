import { useContext, useState } from 'react'
import api from '../Services/app'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

import OtpContext from './Otp Verification/OtpContext'
import { showInfoToast } from '../utils/toastNotifications'

const Login = () => {

  const[email,setEmail] = useState("")
  const[password,setPassword] = useState("")
  const[registerNumber,setRegisterNumber] = useState("")
  const[errorMessage,setErrorMessage] = useState("")
  const[isSendingForgotOtp,setIsSendingForgotOtp] = useState(false)


  const{requestOtp} = useContext(OtpContext)
  const navigate = useNavigate()

  const handleSubmit = async(e)=>{
    e.preventDefault()
    setErrorMessage("")

    try{
      const response = await api.post("/campus/login",{
        email,
        registerNumber,
        password,
        
      })

      const loginId = response.data.loginId

      await requestOtp(undefined,"login",loginId)

      showInfoToast("Otp sent", "otp-sent")
      

      navigate('/otp',{
        state:{
          purpose:"login",
          loginId

        }
      })

      // localStorage.setItem('token',response.data.token)
      // login(response.data.user)
      // navigate('/home')
      resetForm()
    }
    catch(error){
      setErrorMessage(
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Unable to log in. Please try again."
          : "Unable to log in. Please try again."
      )
    }
  }

  const handleForgotPassword = async()=>{
    setErrorMessage("")

    if(!email.trim()){
      setErrorMessage("Please enter your email address first to reset your password.")
      return
    }

    try{
      setIsSendingForgotOtp(true)
      await requestOtp(email.trim(),"forgot password")

      navigate('/otp',{
        state:{
          email:email.trim(),
          purpose:"forgot password"
        }
      })
    }
    catch(error){
      setErrorMessage(
        axios.isAxiosError(error)
          ? error.response?.data?.message || "Unable to send OTP. Please try again."
          : "Unable to send OTP. Please try again."
      )
    }
    finally{
      setIsSendingForgotOtp(false)
    }
  }

  const resetForm=()=>{

       
        setPassword("")
        setEmail("")
        setRegisterNumber("")
    }

  return (
    <div className="min-h-screen overflow-hidden bg-[#F8F5EF] text-[#292522]">
      <main className="mx-auto grid min-h-screen max-w-7xl lg:grid-cols-2">
        <aside className="relative hidden overflow-hidden bg-[#701F32] px-12 py-14 text-white lg:flex lg:flex-col lg:justify-between xl:px-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-[#C5A059]/30" />
          <div className="absolute -right-8 -top-8 h-48 w-48 rounded-full border border-[#C5A059]/25" />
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
            <p className="mt-20 text-sm font-medium uppercase tracking-[0.24em] text-[#D8BD83]">A better campus experience</p>
            <h1 className="mt-5 max-w-lg text-5xl font-semibold leading-tight tracking-tight xl:text-6xl">Your campus.<br />Connected.</h1>
            <p className="mt-6 text-lg text-white/75">Learn. Collaborate. Stay informed.</p>
          </div>
          <div className="relative mx-auto mt-10 w-full max-w-md">
            <svg viewBox="0 0 420 205" fill="none" className="w-full text-[#C5A059]" aria-hidden="true">
              <path d="M28 178h364M52 166h316M85 163V93h250v70M72 92l138-65 138 65H72Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
              <path d="M105 103v60m42-60v60m42-60v60m42-60v60m42-60v60m42-60v60M194 27V12h32v30" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
              <path d="M197 133h26v30h-26zM56 178h308" stroke="currentColor" strokeWidth="3" />
              <path d="M25 181h370" stroke="currentColor" strokeWidth="1" opacity=".45" />
            </svg>
            <p className="mt-2 text-center text-xs tracking-[0.18em] text-white/55">LEARN · SHARE · BELONG</p>
          </div>
        </aside>

        <section className="flex items-center justify-center px-5 py-10 sm:px-8 lg:px-14 xl:px-20">
          <div className="w-full max-w-md">
            <div className="mb-12 flex items-center gap-3 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#701F32] text-[#C5A059]">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path d="m2 9 10-5 10 5-10 5L2 9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                  <path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <span className="font-semibold text-[#701F32]">Campus Connect</span>
            </div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#9A7540]">Student portal</p>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-[#292522] sm:text-[2.75rem]">Welcome back</h2>
            <p className="mt-3 text-base leading-7 text-[#716B63]">Sign in to continue to your campus community.</p>

            <form onSubmit={handleSubmit} className="mt-9 space-y-5">
              <div>
                <label htmlFor="login-email" className="mb-2 block text-sm font-medium text-[#38332F]">Email address</label>
                <input
                  id="login-email"
                  value={email}
                  type="email"
                  required
                  onChange={(e)=>setEmail(e.target.value)}
                  placeholder="you@campus.edu"
                  className="h-12 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                />
              </div>
              <div>
                <label htmlFor="login-register-number" className="mb-2 block text-sm font-medium text-[#38332F]">Register number</label>
                <input
                  id="login-register-number"
                  value={registerNumber}
                  type="text"
                  required
                  onChange={(e)=>setRegisterNumber(e.target.value)}
                  placeholder="Enter your register number"
                  className="h-12 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                />
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label htmlFor="login-password" className="block text-sm font-medium text-[#38332F]">Password</label>
                  <button
                    type="button"
                    onClick={handleForgotPassword}
                    disabled={isSendingForgotOtp}
                    className="text-xs font-semibold text-[#701F32] underline-offset-4 transition hover:text-[#581827] hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {isSendingForgotOtp ? "Sending OTP..." : "Forgot password?"}
                  </button>
                </div>
                <input
                  id="login-password"
                  value={password}
                  type="password"
                  required
                  onChange={(e)=>setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="h-12 w-full rounded-lg border border-[#DED8CE] bg-white px-4 text-sm outline-none transition placeholder:text-[#A49D93] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
                />
              </div>

              {errorMessage && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>}

              <button
                type="submit"
                disabled={!email || !registerNumber || !password}
                className="h-12 w-full rounded-lg bg-[#701F32] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#581827] focus:outline-none focus:ring-4 focus:ring-[#701F32]/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                Login
              </button>

              <p className="pt-2 text-center text-sm text-[#716B63]">
                New to Campus Connect?{" "}
                <Link to="/register" className="font-semibold text-[#701F32] underline-offset-4 transition hover:text-[#581827] hover:underline">Create an account</Link>
              </p>
            </form>
          </div>
        </section>
      </main>
    </div>
  )
}

export default Login