import { io } from "socket.io-client";

const socket = io(
  "https://astrasafe-api.onrender.com"
);

export default socket;