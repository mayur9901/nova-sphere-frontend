"use client";

import { SERVER } from "@/configs/env";
import { io } from "socket.io-client";

const url = SERVER.URL;

if (!url) {
  throw new Error("NEXT_PUBLIC_SOCKET_URL is not configured");
}

export const socket = io(url, {
  autoConnect: false,
  withCredentials: true,
  reconnection: true,
  reconnectionAttempts: Infinity,
  reconnectionDelay: 1000,
  reconnectionDelayMax: 5000,
});
