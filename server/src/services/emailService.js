import * as Brevo from "@getbrevo/brevo";

const apiInstance = new Brevo.TransactionalEmailsApi();

apiInstance.setApiKey(
  Brevo.TransactionalEmailsApiApiKeys.apiKey,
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

    const response = await apiInstance.sendTransacEmail({

      sender: {
        name: "AstraSafe",
        email: "agrawalt607@gmail.com",
      },

      to: [
        {
          email,
        },
      ],

      subject: "Verify Your AstraSafe Account",

      htmlContent: `
        <h2>Welcome to AstraSafe</h2>

        <p>Please verify your email by clicking the button below.</p>

        <a href="${verificationLink}"
           style="background:#2563eb;color:white;padding:12px 20px;
                  border-radius:6px;text-decoration:none;">
          Verify Email
        </a>
      `,
    });

    console.log("EMAIL SENT SUCCESSFULLY");
    console.log(response);

    return response;

  } catch (error) {

    console.error("BREVO EMAIL ERROR");

    if (error.response?.body) {
      console.error(error.response.body);
    } else {
      console.error(error);
    }

    throw error;
  }
};