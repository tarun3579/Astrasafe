import express from "express";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import emergencyRoutes from "./routes/emergencyRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import locationRoutes from "./routes/locationRoutes.js";
import journeyRoutes from "./routes/journeyRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import guardianAlertRoutes from "./routes/guardianAlertRoutes.js";
import incidentRoutes from "./routes/incidentRoutes.js";
import chatRoutes from "./routes/chatRoutes.js";
import guardianResponseRoutes from "./routes/guardianResponseRoutes.js";
const app = express();

app.use(cors());

app.use(express.json());

/* ROUTES */
app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/emergency", emergencyRoutes);

app.use("/api/contacts", contactRoutes);

app.use("/api/location", locationRoutes);
app.use("/api/journey",journeyRoutes);
app.use("/api/notifications",notificationRoutes);
app.use("/api/guardian-alerts",guardianAlertRoutes);
app.use("/api/incidents",incidentRoutes);
app.use("/api/chat",chatRoutes);
app.use("/api/guardian-responses",guardianResponseRoutes);
export default app;