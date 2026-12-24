import Mailjet from "node-mailjet";

const sendEmail = async (to, subject, text) => {
    try {
        const mailjet = Mailjet.apiConnect(
            process.env.MAILJET_API_KEY,
            process.env.MAILJET_SECRET_KEY
        );

        const recipients = Array.isArray(to)
            ? to
            : to.split(",");

        const response = await mailjet
            .post("send", { version: "v3.1" })
            .request({
                Messages: recipients.map((email) => ({
                    From: {
                        Email: process.env.MAILJET_SENDER_EMAIL,
                        Name: "Campus Connect"
                    },
                    To: [
                        {
                            Email: email.trim()
                        }
                    ],
                    Subject: subject,
                    TextPart: text
                }))
            });

        console.log("Emails accepted by Mailjet");

        return response.body;

    } catch (error) {
        console.error(
            "Mailjet error:",
            error.statusCode,
            error.message
        );
    }
};

export default sendEmail;