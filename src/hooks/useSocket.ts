import { useEffect, useRef } from "react";

import { socket } from "@/config/socket";

interface SocketConfig<T> {
  event?: string;
  handler?: (data: T) => void;
  emit?: string;
  emitData?: unknown;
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
  emitData,
  dependencies = [],
  enabled = true,
}: SocketConfig<T>) => {
  const handlerRef = useRef(handler);
  const emitDataRef = useRef(emitData);

  useEffect(() => {
    handlerRef.current = handler;
    emitDataRef.current = emitData;
  }, [handler, emitData]);

  useEffect(() => {
    if (!enabled || !emit) return;

    const handleEmit = () => {
      socket.emit(emit, emitDataRef.current || undefined);
    };

    if (socket.connected) {
      handleEmit();
    } else {
      socket.once("connect", handleEmit);
      return () => {
        socket.off("connect", handleEmit);
      };
    }
  }, [emit, enabled, ...dependencies]);

  useEffect(() => {
    if (!enabled || !event || !handlerRef.current) return;

    const stableHandler = (data: T) => {
      handlerRef.current?.(data);
    };

    socket.on(event, stableHandler);

    return () => {
      socket.off(event, stableHandler);
    };
  }, [event, enabled]);

  return {
    emit: <E>(emitEvent: string, data: E) => socket.emit(emitEvent, data),
    disconnect: () => socket.disconnect(),
    connect: () => socket.connect(),
    isConnected: () => socket.connected,
  };
};
