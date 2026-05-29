import dotenv from "dotenv";

import http from "http";

import { Server } from "socket.io";

import app from "./app.js";

import connectDB from "./database/db.js";

import testSmsRoute from "./routes/testSmsRoute.js";
import aiRoutes from "./routes/aiRoutes.js";

dotenv.config();

connectDB();

/* SERVER */

const server =
  http.createServer(app);

/* SOCKET */

const io = new Server(server, {

  cors: {
    origin: "http://localhost:5173",
  },

});

/* SOCKET CONNECTION */

io.on("connection", (socket) => {

  console.log("User connected");

  /* LOCATION UPDATE */

  socket.on(
    "send-location",
    (data) => {

      io.emit(
        "receive-location",
        data
      );

    }
  );

  socket.on("disconnect", () => {

    console.log("User disconnected");

  });

});

const PORT =
  process.env.PORT || 5000;

server.listen(PORT, () => {

  console.log(
    `Server running on port ${PORT}`
  );
  app.use(

  "/api",

  testSmsRoute

);
app.use(
  "/api",
  aiRoutes
);
});