import { getSocket } from "./socket";

export const newConversation = (payload: any, off: boolean = false) => {
  const socket = getSocket();
  if (!socket) {
    console.log("Socket not connected");
    return;
  }

  if (off) {
    socket.off("newConversation", payload); // payload is callback
  } else if (typeof payload === "function") {
    socket.on("newConversation", payload); // payload is callback
  } else {
    socket.emit("newConversation", payload); // sending payload as data
  }
};

export const getConversations = (payload: any, off: boolean = false) => {
  const socket = getSocket();
  if (!socket) {
    console.log("Socket not connected");
    return;
  }

  if (off) {
    socket.off("getConversations", payload); // payload is callback
  } else if (typeof payload === "function") {
    socket.on("getConversations", payload); // payload is callback
  } else {
    socket.emit("getConversations", payload); // sending payload as data
  }
};

export const newMessage = (payload: any, off: boolean = false) => {
  const socket = getSocket();
  if (!socket) {
    console.log("Socket not connected");
    return;
  }

  if (off) {
    socket.off("newMessage", payload); // payload is callback
  } else if (typeof payload === "function") {
    socket.on("newMessage", payload); // payload is callback
  } else {
    socket.emit("newMessage", payload); // sending payload as data
  }
};

export const getMessages = (payload: any, off: boolean = false) => {
  const socket = getSocket();
  if (!socket) {
    console.log("Socket not connected");
    return;
  }

  if (off) {
    socket.off("getMessages", payload); // payload is callback
  } else if (typeof payload === "function") {
    socket.on("getMessages", payload); // payload is callback
  } else {
    socket.emit("getMessages", payload); // sending payload as data
  }
};
