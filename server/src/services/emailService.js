import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

console.log("EMAIL_USER =", process.env.EMAIL_USER);
console.log(
  "EMAIL_PASS =",
  process.env.EMAIL_PASS ? "Loaded" : "Missing"
);

const transporter = nodemailer.createTransport({

  host: "smtp.gmail.com",

  port: 465,

  secure: true,

  auth: {

    user: process.env.EMAIL_USER,

    pass: process.env.EMAIL_PASS,

  },

  connectionTimeout: 10000,

  greetingTimeout: 10000,

  socketTimeout: 10000,

});

export const sendVerificationEmail = async (

  email,

  verificationLink

) => {

  try {

    console.log("=================================");
    console.log("SENDING EMAIL TO:", email);

    const info =
      await transporter.sendMail({

        from:
          `"AstraSafe" <${process.env.EMAIL_USER}>`,

        to: email,

        subject:
          "Verify Your AstraSafe Account",

        html: `

          <h2>Welcome to AstraSafe</h2>

          <p>
            Please verify your email.
          </p>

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

        `,

      });

    console.log(
      "EMAIL SENT SUCCESSFULLY"
    );

    console.log(
      "MESSAGE ID:",
      info.messageId
    );

    console.log("=================================");

    return info;

  } catch (error) {

    console.error("=================================");
    console.error("EMAIL ERROR");
    console.error(error);
    console.error("=================================");

    throw error;

  }

};