import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  createEmergency,
} from "../controllers/emergencyController.js";

const router = express.Router();

/* CREATE SOS */

router.post(
  "/sos",
  protect,
  createEmergency
);

export default router;