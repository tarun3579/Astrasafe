import express
from "express";

import {

  analyzeEmergency,

} from "../services/aiService.js";

const router =
  express.Router();

router.post(

  "/ai/analyze",

  async (req, res) => {

    try {

      const { message } =
        req.body;

      const result =

        await analyzeEmergency(
          message
        );

      res.json({

        success: true,

        result,

      });

    } catch (error) {

      res.status(500).json({

        success: false,

      });

    }

  }

);

export default router;