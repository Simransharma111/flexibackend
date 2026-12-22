
import "dotenv/config";
import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY?.trim();
const resend = apiKey ? new Resend(apiKey) : null;

export const sendEmail = async ({
  from,
  to,
  subject,
  text,
  html,
}) => {
  if (!resend) {
    throw new Error("RESEND_API_KEY is missing.");
  }

  const sender = from || process.env.EMAIL_FROM;

  if (!sender) {
    throw new Error("EMAIL_FROM is missing.");
  }

  if (!to) {
    throw new Error("Recipient email is missing.");
  }

  try {
    console.log("Sending password reset email:", {
      sender,
      recipient: to,
      subject,
    });

    const { data, error } = await resend.emails.send({
      from: sender,
      to: [to],
      subject,
      text,
      html,
    });

    if (error) {
      console.error("RESEND REJECTED EMAIL:", error);
      throw new Error(error.message || "Email delivery failed.");
    }

    console.log("RESEND ACCEPTED EMAIL:", data?.id);

    return data;
  } catch (error) {
    console.error("EMAIL SERVICE FAILURE:", {
      message: error.message,
      name: error.name,
      statusCode: error.statusCode,
    });

    throw error;
  }
};

export default sendEmail;
