import nodemailer from "nodemailer"

const sendOtpEmail = async(email,otp,purpose)=>{
    if(!process.env.EMAIL_USER || !process.env.EMAIL_PASS){
        throw new Error("EMAIL_USER or EMAIL_PASS is not configured")
    }

    const transporter = nodemailer.createTransport({
    
        service : "gmail",
        auth : {
            user:process.env.BREVO_SENDER_EMAIL,
            pass:process.env.BREVO_API_KEY
        }
    })

    const Otp = await transporter.sendMail({

        from : `"campus connect" <${process.env.BREVO_SENDER_EMAIL}> `,
        to:email,
        subject:`Otp verification for ${purpose}`,
        text:` This is your otp ${otp} Valid for 5 minutes`
    })

    console.log("Otp send" , Otp.messageId)

    return Otp

}

export default sendOtpEmail