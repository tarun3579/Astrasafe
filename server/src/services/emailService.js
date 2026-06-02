import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();
console.log("EMAIL_USER =", process.env.EMAIL_USER);

console.log(
  "EMAIL_PASS =",
  process.env.EMAIL_PASS
    ? "Loaded"
    : "Missing"
);
const transporter =
  nodemailer.createTransport({

    service: "gmail",

    auth: {

      user:
        process.env.EMAIL_USER,

      pass:
        process.env.EMAIL_PASS,

    },

  });

export const sendVerificationEmail =
  async (

    email,
    verificationLink

  ) => {

    try {

      await transporter.sendMail({

        from:
          process.env.EMAIL_USER,

        to: email,

        subject:
          "Verify Your AstraSafe Account",

        html: `
          <h2>Welcome to AstraSafe</h2>

          <p>
            Please verify your email address by clicking the button below.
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

          <p>
            If you did not create this account,
            please ignore this email.
          </p>
        `,

      });

      console.log(
        "Verification email sent"
      );

    } catch (error) {

      console.log(
        "Email Error:",
        error.message
      );

    }

  };