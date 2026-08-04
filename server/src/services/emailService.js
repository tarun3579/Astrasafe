import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

console.log("EMAIL_USER =", process.env.EMAIL_USER);

console.log(
  "EMAIL_PASS =",
  process.env.EMAIL_PASS ? "Loaded" : "Missing"
);

const transporter = nodemailer.createTransport({

  service: "gmail",

  auth: {

    user: process.env.EMAIL_USER,

    pass: process.env.EMAIL_PASS,

  },

});

export const sendVerificationEmail = async (

  email,

  verificationLink

) => {

  try {

    console.log("=================================");
    console.log("VERIFYING SMTP CONNECTION...");

    await transporter.verify();

    console.log("SMTP CONNECTION SUCCESS");

    console.log("SENDING EMAIL TO:", email);

    const info = await transporter.sendMail({

      from: `"AstraSafe" <${process.env.EMAIL_USER}>`,

      to: email,

      subject: "Verify Your AstraSafe Account",

      html: `
        <h2>Welcome to AstraSafe</h2>

        <p>Please verify your email by clicking below.</p>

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

        <br><br>

        <small>
          If you did not create this account,
          ignore this email.
        </small>
      `,

    });

    console.log("EMAIL SENT SUCCESSFULLY");
    console.log("MESSAGE ID:", info.messageId);
    console.log("=================================");

    return info;

  } catch (error) {

    console.error("=================================");
    console.error("EMAIL FAILED");
    console.error(error);
    console.error("=================================");

    throw error;

  }

};