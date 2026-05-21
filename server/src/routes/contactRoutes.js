import express from "express";

import protect
from "../middleware/authMiddleware.js";

import {

  addContact,
  getContacts,
  deleteContact,

} from "../controllers/contactController.js";

const router = express.Router();

/* ROUTES */

router.post(
  "/",
  protect,
  addContact
);

router.get(
  "/",
  protect,
  getContacts
);

router.delete(
  "/:id",
  protect,
  deleteContact
);

export default router;