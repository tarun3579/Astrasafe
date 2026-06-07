import express from "express";

import {

  sendMobileOTP,

  verifyMobileOTP,

} from "../controllers/otpController.js";

const router =
  express.Router();

router.post(

  "/send",

  sendMobileOTP

);

router.post(

  "/verify",

  verifyMobileOTP

);

export default router;