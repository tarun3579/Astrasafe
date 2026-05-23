import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {

  getGuardianAlerts,

} from "../controllers/guardianAlertController.js";

const router = express.Router();

/* GET ALERTS */

router.get(
  "/",
  protect,
  getGuardianAlerts
);

export default router;  