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

      console.log("=================================");
      console.log("REGISTER REQUEST:", req.body);

      /* CHECK EXISTING USER */

      const existingUser =
        await User.findOne({

          email:
            email.trim().toLowerCase(),

        });

      console.log(
        "EMAIL RECEIVED:",
        email
      );

      console.log(
        "EXISTING USER:",
        existingUser
      );

      if (existingUser) {

        console.log(
          "USER ALREADY EXISTS -> RETURNING 400"
        );

        return res.status(400).json({

          message:
            "User already exists",

        });

      }

      /* HASH PASSWORD */

      const hashedPassword =
        await bcrypt.hash(

          password,

          10

        );

      /* CREATE TOKEN */

      const verificationToken =
        uuidv4();

      /* CREATE USER */

      const user =
        await User.create({

          fullName,

          email:
            email.trim().toLowerCase(),

          mobile,

          password:
            hashedPassword,

          emailVerified:
            false,

          mobileVerified:
            false,

          verificationToken,

        });

      console.log(
        "USER CREATED:",
        user.email
      );

      /* VERIFICATION LINK */

      const verificationLink =

        `https://astrasafe-api.onrender.com/api/auth/verify-email/${verificationToken}`;

      console.log(
        "VERIFICATION LINK:",
        verificationLink
      );

      console.log(
        "SENDING EMAIL..."
      );

      /* SEND EMAIL */

      await sendVerificationEmail(

        email,

        verificationLink

      );

      console.log(
        "EMAIL SENT SUCCESSFULLY"
      );

      console.log(
        "SENDING SUCCESS RESPONSE"
      );

      res.status(201).json({

        message:
          "Registration successful. Please verify your email.",

      });

    } catch (error) {

      console.log(
        "================================="
      );

      console.error(
        "REGISTER ERROR:"
      );

      console.error(error);

      console.log(
        "================================="
      );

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

      const user =
        await User.findOne({

          email:
            email.trim().toLowerCase(),

        });

      if (!user) {

        return res.status(400).json({

          message:
            "Invalid credentials",

        });

      }

      if (!user.emailVerified) {

        return res.status(401).json({

          message:
            "Please verify your email before logging in.",

        });

      }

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

      console.error(error);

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

        return res.status(400).send(`

          <h2>Invalid verification link</h2>

        `);

      }

      user.emailVerified =
        true;

      user.verificationToken =
        null;

      await user.save();

      res.send(`

        <h2>Email verified successfully.</h2>

        <p>You may now return to AstraSafe and login.</p>

      `);

    } catch (error) {

      console.error(error);

      res.status(500).send(`

        <h2>Verification failed.</h2>

      `);

    }

  };