
import "dotenv/config";
import nodemailer from "nodemailer";

const emailUser = process.env.EMAIL_USER?.trim();
const emailPassword = process.env.EMAIL_PASSWORD?.replace(/\s/g, "");
const emailFrom = process.env.EMAIL_FROM?.trim();

const transporter =
  emailUser && emailPassword
    ? nodemailer.createTransport({
        host: "smtp.gmail.com",
        port: 465,
        secure: true,
        auth: {
          user: emailUser,
          pass: emailPassword,
        },
        family: 4,
        connectionTimeout: 15000,
        greetingTimeout: 15000,
        socketTimeout: 20000,
      })
    : null;

export const sendEmail = async ({
  from,
  to,
  subject,
  text,
  html,
}) => {
  if (!transporter) {
    throw new Error(
      "Gmail SMTP credentials are missing. Check EMAIL_USER and EMAIL_PASSWORD."
    );
  }

  const sender = from || emailFrom || emailUser;

  if (!to) {
    throw new Error("Recipient email is missing.");
  }

  if (!subject) {
    throw new Error("Email subject is missing.");
  }

  try {
    console.log("Sending email through Gmail SMTP:", {
      recipient: to,
      subject,
    });

    const info = await transporter.sendMail({
      from: sender,
      to,
      subject,
      text,
      html,
    });

    console.log("GMAIL EMAIL ACCEPTED:", {
      messageId: info.messageId,
      accepted: info.accepted,
      rejected: info.rejected,
    });

    if (!info.accepted?.length) {
      throw new Error("Gmail did not accept the recipient.");
    }

    return info;
  } catch (error) {
    console.error("GMAIL EMAIL FAILURE:", {
      message: error.message,
      code: error.code,
      responseCode: error.responseCode,
    });

    throw error;
  }
};

export default sendEmail;
