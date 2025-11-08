import { ENV } from "../lib/env.js";
import { resendClient, sender } from "../lib/resend.js";
import { createWelcomeEmailTemplate } from "./emailTemplates.js";

export const sendWelcomeEmail = async (email, name, clientURL) => {
  try {
    //Determine client URL dynamically if not passed
    const frontendURL = clientURL || 
      (ENV.NODE_ENV === "development" 
        ? "http://localhost:5173" 
        : "https://somchat.com");  // replace with your production URL

    console.log("CLIENT URL used in email:", frontendURL);  // Debugging

    const { data, error } = await resendClient.emails.send({
      from: `${sender.name} <${sender.email}>`,
      to: email,
      subject: "Welcome to Somchat!",
      html: createWelcomeEmailTemplate(name, frontendURL), // pass URL to template
    });

    if (error) {

    console.error("RESEND ERROR:", error);
      throw error; 
    }

    console.log("Welcome Email sent successfully", data);

  } catch (err) {
    console.error("SEND EMAIL ERROR:", err);
    throw err;
  }
};
