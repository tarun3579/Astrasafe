import {
  TransactionalEmailsApi,
  SendSmtpEmail,
} from "@getbrevo/brevo";

const apiInstance = new TransactionalEmailsApi();

apiInstance.setApiKey(
  TransactionalEmailsApi.ApiKeys.apiKey,
  process.env.BREVO_API_KEY
);

export const sendVerificationEmail = async (
  email,
  verificationLink
) => {
  try {
    console.log("=================================");
    console.log("Sending email via Brevo API...");
    console.log("Recipient:", email);

    const emailData = new SendSmtpEmail();

    emailData.sender = {
      name: "AstraSafe",
      email: "agrawalt607@gmail.com",
    };

    emailData.to = [
      {
        email,
      },
    ];

    emailData.subject = "Verify Your AstraSafe Account";

    emailData.htmlContent = `
      <h2>Welcome to AstraSafe</h2>

      <p>Please verify your email by clicking the button below.</p>

      <a
        href="${verificationLink}"
        style="
          background:#2563eb;
          color:white;
          padding:12px 20px;
          text-decoration:none;
          border-radius:6px;
          display:inline-block;
        "
      >
        Verify Email
      </a>
    `;

    const response =
      await apiInstance.sendTransacEmail(emailData);

    console.log("EMAIL SENT SUCCESSFULLY");
    console.log(response);

    return response;

  } catch (error) {

    console.error("=================================");
    console.error("BREVO EMAIL ERROR");

    if (error.response) {
      console.error(error.response.body);
    } else {
      console.error(error);
    }

    console.error("=================================");

    throw error;
  }
};