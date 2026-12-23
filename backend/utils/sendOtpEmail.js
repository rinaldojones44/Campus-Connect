import nodemailer from "nodemailer"

const sendViaBrevo = async ({ apiKey, fromEmail, to, subject, text }) => {
    const response = await fetch("https://api.brevo.com/v3/smtp/email", {
        method: "POST",
        headers: {
            "accept": "application/json",
            "api-key": apiKey,
            "content-type": "application/json"
        },
        body: JSON.stringify({
            sender: { name: "Campus Connect", email: fromEmail },
            to: [{ email: to }],
            subject,
            textContent: text
        }),
        signal: AbortSignal.timeout(10000)
    })

    if (!response.ok) {
        const errorBody = await response.text().catch(() => "")
        throw new Error(`Brevo email failed (${response.status}): ${errorBody}`)
    }

    return response.json()
}

const sendViaResend = async ({ apiKey, fromEmail, to, subject, text }) => {
    const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${apiKey}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            from: `Campus Connect <${fromEmail}>`,
            to: [to],
            subject,
            text
        }),
        signal: AbortSignal.timeout(10000)
    })

    if (!response.ok) {
        const errorBody = await response.text().catch(() => "")
        throw new Error(`Resend email failed (${response.status}): ${errorBody}`)
    }

    return response.json()
}

const sendOtpEmail = async(email,otp,purpose)=>{
    const subject = `Otp verification for ${purpose}`
    const text = `This is your otp ${otp} Valid for 5 minutes`
    const fromEmail = (process.env.EMAIL_FROM || process.env.EMAIL_USER || "").trim()

    if(process.env.BREVO_API_KEY){
        if(!fromEmail){
            throw new Error("EMAIL_FROM or EMAIL_USER is not configured")
        }
        return sendViaBrevo({
            apiKey: process.env.BREVO_API_KEY,
            fromEmail,
            to: email,
            subject,
            text
        })
    }

    if(process.env.RESEND_API_KEY){
        if(!fromEmail){
            throw new Error("EMAIL_FROM or EMAIL_USER is not configured")
        }
        return sendViaResend({
            apiKey: process.env.RESEND_API_KEY,
            fromEmail,
            to: email,
            subject,
            text
        })
    }

    if(!process.env.EMAIL_USER || !process.env.EMAIL_PASS){
        throw new Error("EMAIL_USER or EMAIL_PASS is not configured")
    }

    const transporter = nodemailer.createTransport({
        service : "gmail",
        auth : {
            user:process.env.EMAIL_USER,
            pass:process.env.EMAIL_PASS
        },
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000
    })

    const Otp = await transporter.sendMail({
        from : `"campus connect" <${process.env.EMAIL_USER}>`,
        to:email,
        subject,
        text
    })

    console.log("Otp send" , Otp.messageId)

    return Otp
}

export default sendOtpEmail