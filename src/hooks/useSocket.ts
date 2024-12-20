import { useEffect, useRef } from "react";

import { socket } from "@/config/socket";

interface SocketConfig<T> {
  event?: string;
  handler?: (data: T) => void;
  emit?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dependencies?: any[];
  enabled?: boolean;
}

/**
 * Custom hook for managing socket connections and event handling
 * @template T - Type of data received from socket event
 */
export const useSocket = <T>({
  event,
  handler,
  emit,
  dependencies = [],
  enabled = true,
}: SocketConfig<T>) => {
  // Keep handler reference stable
  const handlerRef = useRef(handler);

  // Update handler ref when handler changes
  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  // Ensure socket is connected only once
  useEffect(() => {
    if (!socket.connected) {
      socket.connect();
    }
  }, []);

  // Setup socket event listener
  useEffect(() => {
    if (!enabled) return;

    if (emit) {
      socket.emit(emit);
    }

    if (!event) return;
    if (!handlerRef.current) return;

    // Create stable callback that uses latest handler
    const stableHandler = (data: T) => {
      handlerRef.current?.(data);
    };

    // Add event listener
    socket.on(event, stableHandler);

    // Cleanup function
    return () => {
      socket.off(event, stableHandler);

      // If this was the last socket event listener, disconnect
      if (socket.listeners(event).length === 0) {
        socket.disconnect();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event, enabled, ...dependencies]);

  // Return functions to manually emit events and manage connection
  return {
    emit: <E>(emitEvent: string, data: E) => socket.emit(emitEvent, data),
    disconnect: () => socket.disconnect(),
    connect: () => socket.connect(),
    isConnected: () => socket.connected,
  };
};
