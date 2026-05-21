import express from "express";
import cors from "cors";

import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

/* ROUTES */

app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("AstraSafe API Running");
});

export default app;