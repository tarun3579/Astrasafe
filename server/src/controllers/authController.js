import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import User from "../models/User.js";

/* GENERATE TOKEN */

const generateToken = (id) => {

  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );

};

/* REGISTER */

export const registerUser = async (req, res) => {

  try {

    const {
      fullName,
      email,
      mobile,
      password
    } = req.body;

    /* CHECK USER */

    const existingUser = await User.findOne({ email });

    if (existingUser) {

      return res.status(400).json({
        message: "User already exists",
      });

    }

    /* HASH PASSWORD */

    const hashedPassword =
      await bcrypt.hash(password, 10);

    /* CREATE USER */

    const user = await User.create({
      fullName,
      email,
      mobile,
      password: hashedPassword,
    });

    /* TOKEN */

    const token = generateToken(user._id);

    res.status(201).json({

      message: "User registered successfully",

      token,

      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};

/* LOGIN */

export const loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    /* FIND USER */

    const user = await User.findOne({ email });

    if (!user) {

      return res.status(400).json({
        message: "Invalid credentials",
      });

    }

    /* CHECK PASSWORD */

    const isMatch =
      await bcrypt.compare(password, user.password);

    if (!isMatch) {

      return res.status(400).json({
        message: "Invalid credentials",
      });

    }

    /* TOKEN */

    const token = generateToken(user._id);

    res.status(200).json({

      message: "Login successful",

      token,

      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
      },

    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};