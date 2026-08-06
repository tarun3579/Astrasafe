import axios from "axios";

export const sendVerificationEmail = async (
  email,
  verificationLink
) => {

  try {

    console.log("=================================");
    console.log("Sending email via Brevo API...");
    console.log("Recipient:", email);

    const response = await axios.post(

      "https://api.brevo.com/v3/smtp/email",

      {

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

          <p>
            Thank you for registering.
          </p>

          <p>
            Click the button below to verify your email.
          </p>

          <a
            href="${verificationLink}"
            style="
              background:#2563eb;
              color:white;
              padding:12px 20px;
              border-radius:6px;
              text-decoration:none;
              display:inline-block;
            "
          >
            Verify Email
          </a>

        `,

      },

      {

        headers: {

          "api-key": process.env.BREVO_API_KEY,

          "Content-Type": "application/json",

        },

      }

    );

    console.log("EMAIL SENT SUCCESSFULLY");

    console.log(response.data);

    return response.data;

  } catch (error) {

    console.log("=================================");

    console.error("BREVO EMAIL ERROR");

    if (error.response) {

      console.error(error.response.data);

    } else {

      console.error(error);

    }

    console.log("=================================");

    throw error;

  }

};