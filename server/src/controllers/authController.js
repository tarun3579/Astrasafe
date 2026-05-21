import bcrypt from "bcrypt";

import User from "../models/User.js";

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

    const hashedPassword = await bcrypt.hash(password, 10);

    /* CREATE USER */

    const user = await User.create({
      fullName,
      email,
      mobile,
      password: hashedPassword,
    });

    res.status(201).json({
      message: "User registered successfully",
      user,
    });

  } catch (error) {

    res.status(500).json({
      message: error.message,
    });

  }

};