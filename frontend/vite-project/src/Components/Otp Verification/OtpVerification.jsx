import { useContext, useEffect, useState } from 'react'
import OtpContext from './OtpContext'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import AuthContext from '../AuthContext'

const OtpVerification = () => {

  const {otpVerification , requestOtp} = useContext(OtpContext)
  const {login} = useContext(AuthContext)

  const location = useLocation()

  const navigate = useNavigate()

 const {email,purpose,loginId} = location.state || {}


 const [otp,setOtp] = useState("")
 const [errorMessage,setErrorMessage] = useState("")
 const [now,setNow] = useState(Date.now())

 useEffect(()=>{
   const timer = window.setInterval(()=>setNow(Date.now()),1000)
   return ()=>window.clearInterval(timer)
 },[])

//  const resendTime = resendAvailableAt ? new Date(resendAvailableAt).getTime() : 0
//  const resendSeconds = Math.max(0,Math.ceil((resendTime-now)/1000))

const handleVerify = async(e)=>{

try{
  e.preventDefault()
  setErrorMessage("")

  const response = await otpVerification(otp,email,purpose,loginId)
  if(purpose === "login"){
    localStorage.setItem("token",response.token)
    login(response.user)
    navigate('/home')
  }else if(purpose === "register"){

    navigate('/home')
    
  }

  else if(purpose==="password change"){
    navigate('/passwordChange')
  }else if(purpose==="forgot password"){
    navigate('/passwordChange',{
      state:{
        email,
        purpose:"forgot password",
        resetToken:response.resetToken
      }
    })
  }
}
catch(error){
  setErrorMessage(error.response?.data?.message || error.message || "OTP verification failed")
}
 }

 const resend = async(e)=>{

  try{
     setErrorMessage("")

     const response = await requestOtp(email,purpose,loginId)
    //  setResendAvailableAt(response.resendAvailableAt)
  }
  catch(error){
    setErrorMessage(error.response?.data?.message || error.message || "OTP resend failed")
  }
 }

 const verifyPasswordChangeOtp = async(e)=>{

        
 }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-5 py-10 text-[#292522]">
      <main className="w-full max-w-md">
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#701F32] text-[#C5A059]">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <path d="m2 9 10-5 10 5-10 5L2 9Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M6 11v5c3.5 2.7 8.5 2.7 12 0v-5M22 9v6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="text-lg font-semibold tracking-wide text-[#701F32]">Campus Connect</span>
        </div>

        <section className="rounded-2xl border border-[#E8E1D6] bg-white p-7 shadow-[0_18px_50px_rgba(54,39,26,0.10)] sm:p-9">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F8F5EF] text-[#701F32] ring-1 ring-[#C5A059]/35">
            <svg viewBox="0 0 24 24" fill="none" className="h-7 w-7" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.7" />
              <path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
              <path d="m4 17 5-4m11 4-5-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".65" />
            </svg>
          </div>
          <h1 className="mt-6 text-center text-3xl font-semibold tracking-tight text-[#292522]">Verify your email</h1>
          <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-6 text-[#716B63]">Enter the 6-digit code sent to your registered email.</p>

          <form onSubmit={handleVerify} className="mt-8 space-y-5">
            <div>
              <label htmlFor="otp-code" className="mb-2 block text-center text-sm font-medium text-[#38332F]">Verification code</label>
              <input
                id="otp-code"
                value={otp}
                placeholder="000000"
                onChange={(e)=>setOtp(e.target.value)}
                type="text"
                maxLength={10}
                inputMode="numeric"
                pattern="[0-9]{6}"
                required
                className="h-14 w-full rounded-lg border border-[#DED8CE] bg-[#FDFCF9] px-4 text-center font-mono text-2xl tracking-[0.5em] text-[#292522] outline-none transition placeholder:text-[#C7C0B5] focus:border-[#701F32] focus:ring-4 focus:ring-[#701F32]/10"
              />
            </div>

            {errorMessage && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{errorMessage}</p>}

            <button
              type="submit"
               className="h-12 w-full rounded-lg bg-[#701F32] px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#581827] focus:outline-none focus:ring-4 focus:ring-[#701F32]/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Verify OTP
            </button>
            <button
              type="button"
              onClick={resend}
              // disabled={resendSeconds > 0}
              className="w-full rounded-lg px-4 py-2 text-sm font-medium text-[#701F32] transition hover:bg-[#F8F5EF] disabled:cursor-not-allowed disabled:opacity-50"
            >
              Resend
            </button>
          </form>
        </section>
        <p className="mt-6 text-center text-xs text-[#8B8379]">Keep your verification code private.</p>
      </main>
    </div>
  )
}

export default OtpVerification