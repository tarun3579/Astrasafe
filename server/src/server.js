import dotenv from "dotenv";
dotenv.config();
console.log("===== ENV TEST =====");
console.log("TWILIO_ACCOUNT_SID =", process.env.TWILIO_ACCOUNT_SID);
console.log("TWILIO_AUTH_TOKEN =", process.env.TWILIO_AUTH_TOKEN ? "Loaded" : "Missing");
console.log("TWILIO_PHONE =", process.env.TWILIO_PHONE);
console.log("====================");

import http from "http";

import { Server } from "socket.io";

import app from "./app.js";

import connectDB from "./database/db.js";

import testSmsRoute from "./routes/testSmsRoute.js";
import aiRoutes from "./routes/aiRoutes.js";

/* DATABASE */

connectDB();

/* ROUTES */

app.use("/api", testSmsRoute);
app.use("/api", aiRoutes);

/* HTTP SERVER */

const server =
  http.createServer(app);

/* SOCKET.IO */

const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "https://astrasafe-lime.vercel.app",
    ],
    methods: ["GET", "POST"],
    credentials: true,
  },
});

/* SOCKET CONNECTION */

io.on(

  "connection",

  (socket) => {

    console.log(
      "User connected"
    );

    /* LIVE LOCATION */

    socket.on(

      "send-location",

      (data) => {

        io.emit(

          "receive-location",

          data

        );

      }

    );

    socket.on(

      "disconnect",

      () => {

        console.log(
          "User disconnected"
        );

      }

    );

  }

);

/* START SERVER */

const PORT =
  process.env.PORT || 5000;

server.listen(

  PORT,

  () => {

    console.log(

      `Server running on port ${PORT}`

    );

  }

);