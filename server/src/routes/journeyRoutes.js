import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {

  startJourney,
  updateJourney,
  stopJourney,

} from "../controllers/journeyController.js";

const router = express.Router();

/* START */

router.post(
  "/start",
  protect,
  startJourney
);

/* UPDATE */

router.put(
  "/:id/location",
  protect,
  updateJourney
);

/* STOP */

router.put(
  "/:id/stop",
  protect,
  stopJourney
);

export default router;