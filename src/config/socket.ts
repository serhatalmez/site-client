import { io } from "socket.io-client";

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL as string, {
  withCredentials: true,
});

if (typeof window !== "undefined") {
  socket.auth = { token: localStorage.getItem("a_token") };
}

export default socket;
