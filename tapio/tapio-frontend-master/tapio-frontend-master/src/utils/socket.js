// src/services/socket.js
import { io } from "socket.io-client";

let socket;

export const initSocket = (userId) => {
  socket = io(import.meta.env.VITE_API_SOCKET_URL, {
    transports: ["websocket"],
  });

  socket.emit("join", userId); // optional (for user-specific updates)

  return socket;
};

export const getSocket = () => socket;