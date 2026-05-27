import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {
  getIncidents,
} from "../controllers/incidentController.js";

const router = express.Router();

/* GET INCIDENTS */

router.get(
  "/",
  protect,
  getIncidents
);

export default router;