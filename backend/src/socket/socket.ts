import { Server } from "http";
import { Socket, Server as SocketIOServer } from "socket.io";
import jwt from "jsonwebtoken";
import { registerUserEvents } from "./userEvents";
import { Conversation } from "../models/conversation.model";
import { registerChatEvents } from "./chatEvents";

export function initializeSocket(server: Server): SocketIOServer {
  const io = new SocketIOServer(server, {
    cors: {
      origin: "*",
    },
  });

  io.use((socket, next) => {
    const token = socket.handshake.auth?.token;
    if (!token) {
      return next(new Error("Authentication Error: No Token Provided"));
    }

    jwt.verify(
      token,
      process.env.JWT_SECRET as string,
      (error: any, decoded: any) => {
        if (error) {
          return next(new Error("Authentication Error: Invalid Token"));
        }

        let userData = decoded.user;
        socket.data = userData;
        socket.data.userId = userData.id;

        next();
      },
    );
  });

  io.on("connection", async (socket: Socket) => {
    console.log(
      `User connected : ${socket.data.userId}, username: ${socket.data.name}`,
    );

    registerUserEvents(io, socket);
    registerChatEvents(io, socket);

    try {
      const conversations = await Conversation.find({
        participants: socket.data.userId,
      }).select("_id");

      conversations.forEach((conversation) => {
        socket.join(conversation._id.toString());
      });
    } catch (error) {
      console.log("Error joining conversations", error);
    }

    socket.on("disconnect", () => {
      console.log(`User disconnected : ${socket.data.userId}`);
    });
  });

  return io;
}
