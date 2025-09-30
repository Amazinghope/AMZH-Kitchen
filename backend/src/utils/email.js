import nodemailer from 'nodemailer'

export const createTransporter = () => {
    //Use env var for Gmail app password:
    // process.env.Gmail_USER = 'yourgmail.com'
    // process.env.Gmail_PASS = 'app_password'
    return  nodemailer.createTransport({
        host: 'smtp.gmail.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_PASS,
        },
    })

}

export const sendOtpEmail = async(toEmail, otp) =>{
    const transporter = createTransporter()
    const mailOptions =  {
        from: process.env.GMAIL_USER,
        to: toEmail,
        subject: "Your recipe app otp",
        text: `Your login otp is ${otp}. It expires in 10minutes `,
        html: `<p style='background-color: midnightblue; color: white; padding: 10px;'> Your 
        login OTP is <b> ${otp} </b>. It expires in 10 minutes </p> `
    }

    return transporter.sendMail(mailOptions)
}