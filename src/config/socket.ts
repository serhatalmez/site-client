import { io } from "socket.io-client";

import { isBrowser } from "@/utils/is-browser";

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL as string, {
  withCredentials: true,
  transports: ["websocket"],
  secure: true,
  // autoConnect: !!isBrowser(),
});

export { socket };
