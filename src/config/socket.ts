import { io } from "socket.io-client";

import { isBrowser } from "@/utils/is-browser";

const socket = io(process.env.NEXT_PUBLIC_SOCKET_URL as string, {
  withCredentials: true,
  transports: ["websocket"],
  secure: true,
  autoConnect: !!isBrowser(),
});

// socket.on("connect", () => {
//   const transport = socket.io.engine.transport.name;

//   socket.io.engine.on("upgrade", () => {
//     const upgradedTransport = socket.io.engine.transport.name;
//     console.log(
//       `Socket.io connected using transport: ${upgradedTransport} (upgraded from ${transport})`,
//     );
//   });
// });

socket.on("connect_error", (err) => {
  console.log("Error connecting to socket.io server");
  console.log(err.message);

  console.log((err as any).description);

  console.log((err as any).context);
});

socket.on("disconnect", (reason, details) => {
  console.log("Disconnected from socket.io server");
  console.log(reason);

  console.log((details as any)?.message);

  console.log((details as any)?.description);

  console.log((details as any)?.context);
});

export { socket };
