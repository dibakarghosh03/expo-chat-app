import { Socket, Server as SocketIOServer } from "socket.io";
import { User } from "../models/user.model";
import { generateToken } from "../utils/token";

export function registerUserEvents(io: SocketIOServer, socket: Socket) {
  socket.on("testSocket", (data) => {
    socket.emit("testSocket", { msg: "Its working!!" });
  });
}
