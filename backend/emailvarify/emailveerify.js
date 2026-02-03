import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();
export const varifyEmail = async (token, email) => {

    console.log("verify email function called")
    try {
        console.log(token,email)
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.MAIL_USER,
                pass: process.env.MAIL_PASS,
            },
        }); 
        console.log(transporter)
        const verifyUrl = `${process.env.CLIENT_URL || "http://localhost:3000"}/api/v1/users/verify/${token}`;
        console.log(verifyUrl)
        const mailOptions = {
            from: process.env.MAIL_USER,
            to: email,
            subject: "Email Verification",
            html: `Please verify your email by clicking this link: <a href="${verifyUrl}">${verifyUrl}</a>`,
        };
        
        await transporter.sendMail(mailOptions);
        return token;
    } catch (err) {
        console.error("Email send error:", err);
        return false;
    }
};
