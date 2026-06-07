import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";

import User from "../models/User.js";

import {
  sendVerificationEmail,
} from "../services/emailService.js";

/* GENERATE TOKEN */

const generateToken = (id) => {

  return jwt.sign(

    { id },

    process.env.JWT_SECRET,

    {

      expiresIn: "7d",

    }

  );

};

/* REGISTER */

export const registerUser =
  async (req, res) => {

    try {

      const {

        fullName,
        email,
        mobile,
        password,

      } = req.body;

      /* CHECK EXISTING USER */

     console.log("REGISTER REQUEST:", req.body);

const existingUser =
  await User.findOne({
    email,
  });

console.log("EMAIL RECEIVED:", email);

console.log(
  "EXISTING USER:",
  existingUser
);

if (existingUser) {

  return res.status(400).json({
    message: "User already exists",
  });

}

      /* HASH PASSWORD */

      const hashedPassword =
        await bcrypt.hash(

          password,

          10

        );

      /* VERIFICATION TOKEN */

      const verificationToken =
        uuidv4();

      /* CREATE USER */

      await User.create({

        fullName,

        email,

        mobile,

        password:
          hashedPassword,

        emailVerified:
          false,

        mobileVerified:
          false,

        verificationToken,

      });

      /* EMAIL LINK */

      const verificationLink =

        `http://localhost:5000/api/auth/verify-email/${verificationToken}`;

      /* SEND EMAIL */

      await sendVerificationEmail(

        email,

        verificationLink

      );

      res.status(201).json({

        message:
          "Registration successful. Please verify your email.",

      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

  };

/* LOGIN */

export const loginUser =
  async (req, res) => {

    try {

      const {

        email,
        password,

      } = req.body;

      /* FIND USER */

      const user =
        await User.findOne({

          email,

        });

      if (!user) {

        return res.status(400).json({

          message:
            "Invalid credentials",

        });

      }

      /* EMAIL VERIFICATION */

      if (!user.emailVerified) {

        return res.status(401).json({

          message:
            "Please verify your email before logging in.",

        });

      }

      /* MOBILE VERIFICATION */

      if (!user.mobileVerified) {

        return res.status(403).json({

          message:
            "Mobile verification required",

          mobileVerificationRequired:
            true,

          userId:
            user._id,

          mobile:
            user.mobile,

        });

      }

      /* PASSWORD CHECK */

      const isMatch =
        await bcrypt.compare(

          password,

          user.password

        );

      if (!isMatch) {

        return res.status(400).json({

          message:
            "Invalid credentials",

        });

      }

      /* JWT TOKEN */

      const token =
        generateToken(
          user._id
        );

      res.status(200).json({

        message:
          "Login successful",

        token,

        user: {

          id:
            user._id,

          fullName:
            user.fullName,

          email:
            user.email,

        },

      });

    } catch (error) {

      res.status(500).json({

        message:
          error.message,

      });

    }

  };

/* VERIFY EMAIL */

export const verifyEmail =
  async (req, res) => {

    try {

      const { token } =
        req.params;

      const user =
        await User.findOne({

          verificationToken:
            token,

        });

      if (!user) {

        return res.status(400).send(

          `
          <h2>
            Invalid verification link
          </h2>
          `

        );

      }

      user.emailVerified =
        true;

      user.verificationToken =
        null;

      await user.save();

      res.send(

        `
        <h2>
          Email verified successfully.
        </h2>

        <p>
          You may now return to AstraSafe and login.
        </p>
        `

      );

    } catch (error) {

      res.status(500).send(

        `
        <h2>
          Verification failed.
        </h2>
        `

      );

    }

  };