import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {

  getNotifications,
  markAsRead,

} from "../controllers/notificationController.js";

const router = express.Router();

/* GET */

router.get(
  "/",
  protect,
  getNotifications
);

/* READ */

router.put(
  "/:id/read",
  protect,
  markAsRead
);

export default router;