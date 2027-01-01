"use client";

import { SERVER } from "@/configs/env";
import { io } from "socket.io-client";

const url = SERVER.URL;

if (!url) {
  throw new Error("NEXT_PUBLIC_SOCKET_URL is not configured");
}

export const socket = io(url, {
  autoConnect: false,
  transports: ["websocket"],
  withCredentials: true,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
});

socket.on("connect", () => {
  console.log("Socket connected:", socket.id);
  console.log("Transport:", socket.io.engine.transport.name);
});

socket.on("connect_error", (error) => {
  console.error("Socket connection error:", error.message);
});

socket.on("disconnect", (reason) => {
  console.warn("Socket disconnected:", reason);
});
