import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {

  getMessages,
  sendMessage,

} from "../controllers/chatController.js";

const router = express.Router();

/* GET */

router.get(
  "/",
  protect,
  getMessages
);

/* SEND */

router.post(
  "/",
  protect,
  sendMessage
);

export default router;