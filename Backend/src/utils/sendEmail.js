const apiInstance = require("../config/brevo");

const sendEmail = async (to, subject, content) => {
  if (!process.env.BREVO_API_KEY || !process.env.BREVO_SENDER_EMAIL) {
    throw new Error("BREVO_API_KEY or BREVO_SENDER_EMAIL not set");
  }

  try {
    console.log("Sending email to:", to);

    const result = await apiInstance.sendTransacEmail({
      sender: { email: process.env.BREVO_SENDER_EMAIL, name: "CRM Pro" },
      to: [{ email: to }],
      subject,
      htmlContent: content,
      textContent: content.replace(/<[^>]+>/g, ""), // optional
    });

    console.log(`✅ Email sent to ${to}`);
    return { success: true, result };
  } catch (error) {
    console.error(`❌ Failed to send email to ${to}:`, error.message);
    if (error.response) {
      console.error("Response status:", error.response.status);
      console.error("Response body:", JSON.stringify(error.response.body, null, 2));
    }
    throw new Error("Email sending failed");
  }
};

module.exports = sendEmail;
