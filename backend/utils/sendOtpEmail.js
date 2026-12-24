import Mailjet from "node-mailjet";


const sendOtpEmail = async(email,otp,purpose)=>{
   try{

    const mailjet = Mailjet.apiConnect(
            process.env.MAILJET_API_KEY,
            process.env.MAILJET_SECRET_KEY
        );

          const response = await mailjet
            .post("send", { version: "v3.1" })
            .request({
                Messages: [
                    {
                        From: {
                            Email: process.env.MAILJET_SENDER_EMAIL,
                            Name: "Campus Connect"
                        },
                        To: [
                            {
                                Email: email
                            }
                        ],
                        Subject: `Campus Connect - ${purpose} Verification`,
                        TextPart: `Your OTP for ${purpose} is ${otp}.`,
                        HTMLPart: `
                            <h2>Campus Connect</h2>
                            <p>Your OTP for ${purpose} is:</p>
                            <h1>${otp}</h1>
                            <p>This OTP is valid for 5 minutes.</p>
                            <p>Do not share your OTP with anyone.</p>
                        `
                    }
                ]
            });

        console.log("OTP email accepted by Mailjet");

        return response.body;


   }
   catch(error){
    console.error("Mailjet error:", error.statusCode, error.message);

        throw new Error("Unable to send OTP email");
   }
}

export default sendOtpEmail