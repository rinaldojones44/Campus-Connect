import nodemailer from "nodemailer"

const sendOtpEmail = async(email,otp,purpose)=>{
   
     if (!process.env.BREVO_API_KEY ||
        !process.env.BREVO_SENDER_EMAIL) {

        throw new Error("Brevo credentials are not configured")
    }

    const response = await fetch(
        "https://api.brevo.com/v3/smtp/email",
        {
            method: "POST",

            headers: {
                "api-key": process.env.BREVO_API_KEY,
                "Content-Type": "application/json",
                "Accept": "application/json"
            },

            body: JSON.stringify({
                sender: {
                    name: "Campus Connect",
                    email: process.env.BREVO_SENDER_EMAIL
                },

                to: [{ email }],

                subject: `OTP verification for ${purpose}`,

                textContent: `Your OTP is ${otp}. Valid for 5 minutes.`
            })
        }
    )

    const data = await response.json()

    if (!response.ok) {
        console.error("Brevo error:", response.status, data.code)
        throw new Error("Unable to send OTP email")
    }

    console.log("OTP sent:", data.messageId)

    return data
}

export default sendOtpEmail