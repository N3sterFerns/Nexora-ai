import { Server } from "socket.io";

let io;

export const initSocket = (httpServer) => {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.FRONTEND_URL,
      credentials: true,
    },
  });

  console.log("Socket io is running");

  io.on("connection", (socket) => {
    console.log("A user connected ", socket.id);

    const userId = socket.handshake.auth?.userId;

    if (userId) {
      socket.join(userId); // 🔥 join room
      console.log("User joined room:", userId);
    }
  });
};

export const getIO = () => {
  if (!io) {
    throw new Error("Socket io not initilized");
  }

  return io;
};
