import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {

  createResponse,
  getResponses,
  acknowledgeResponse,

} from "../controllers/guardianResponseController.js";

const router = express.Router();

/* CREATE */

router.post(
  "/",
  protect,
  createResponse
);

/* GET */

router.get(
  "/",
  protect,
  getResponses
);

/* ACKNOWLEDGE */

router.put(
  "/:id",
  protect,
  acknowledgeResponse
);

export default router;