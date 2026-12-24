import OtpContext from './OtpContext'
import api from '../../Services/app'
import toast from 'react-hot-toast'
import { showInfoToast } from '../../utils/toastNotifications'


const OtpProvider = ({children}) => {

    const requestOtp = async(email,purpose,loginId)=>{
        try{
        const payload = {
            email,
            purpose,
            loginId
        }

        const endpoint = purpose === "password change"
            ? '/campus/request-otp/password-change'
            : '/campus/request-otp'
        const response = await api.post(endpoint,payload)
         showInfoToast("Otp Sent", "otp-sent")
        return response.data
       
        }catch(error){
            console.error(error)
            throw error
        }
    }

    const otpVerification = async(otp,email,purpose,loginId)=>{
        try{

            const endpoint = purpose==="password change"
            ?'/campus/request-otp/password-change/verify'
            :'/campus/request-otp/verify'
            const response = await api.post(endpoint,{
                email,
                purpose,
                otp,
                loginId
            })
             toast.success("Otp Verified")
            return response.data
        }catch(error){
            console.error(error)
            console.log(error.stack)
            toast.error("Otp Not verified")
            throw error
        }
    }


  return (
   <OtpContext.Provider value={{
        
       requestOtp,
       otpVerification

   }}>

    {children}


   </OtpContext.Provider>
  )
}

export default OtpProvider