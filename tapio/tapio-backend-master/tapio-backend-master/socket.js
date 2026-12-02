// socket.js
const { Server } = require("socket.io");

let io;

const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("⚡ Socket Connected:", socket.id);

    // Order updates
    socket.on("order:update", (data) => {
      io.emit("order:update", data);
    });

    socket.on("menu:update", (data) => {
      io.emit("menu:update", data);
    });

    socket.on("table:update", (data) => {
      io.emit("table:update", data);
    });

    socket.on("disconnect", () => {
      console.log("❌ Socket Disconnected:", socket.id);
    });
  });

  return io;
};

// 👉 getter (important)
const getIO = () => {
  if (!io) {
    throw new Error("Socket.io not initialized!");
  }
  return io;
};

module.exports = { initSocket, getIO };