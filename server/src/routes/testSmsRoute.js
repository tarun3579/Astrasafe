import express from "express";

import {

  sendSMS

} from "../services/smsService.js";

const router = express.Router();

router.get(

  "/test-sms",

  async (req, res) => {

    try {

      await sendSMS(

        "+91950",

        "🚨 AstraSafe Test SMS"

      );

      res.json({

        success: true,

      });

    } catch (error) {

      res.status(500).json({

        success: false,

      });

    }

  }

);

export default router;