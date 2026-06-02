import express from "express";

import {
  registerUser,
  loginUser,
  verifyEmail,
} from "../controllers/authController.js";

const router = express.Router();

/* AUTH */

router.post(
  "/register",
  registerUser
);

router.post(
  "/login",
  loginUser
);

/* EMAIL VERIFICATION */

router.get(
  "/verify-email/:token",
  verifyEmail
);

export default router;