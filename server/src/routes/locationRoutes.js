import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {

  saveLocation,
  getMyLocation,

} from "../controllers/locationController.js";

const router = express.Router();

/* SAVE LOCATION */

router.post(
  "/",
  protect,
  saveLocation
);

/* GET LOCATION */

router.get(
  "/me",
  protect,
  getMyLocation
);

export default router;