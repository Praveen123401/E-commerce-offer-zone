import nodemailer from "nodemailer";
import "dotenv/config";

const sendEmail = async (to, subject, html) => {
  try {
    // Development mode: Log emails instead of sending
    if (process.env.NODE_ENV !== "production") {
      console.log("📧 EMAIL (DEV MODE - NOT SENT)");
      console.log("━".repeat(50));
      console.log(`To: ${to}`);
      console.log(`Subject: ${subject}`);
      console.log(`Message: ${html}`);
      console.log("━".repeat(50));
      return { success: true, message: "Email logged (dev mode)" };
    }

    // Production mode: Send actual email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL_USER,
        pass: process.env.MAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.MAIL_USER,
      to,
      subject,
      html,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("✅ Email sent:", info.response);
    return info;
  } catch (err) {
    console.error("❌ sendEmail error:", err.message);
    // Don't throw - allow app to continue even if email fails
    return { success: false, message: "Email service unavailable" };
  }
};

export default sendEmail;
