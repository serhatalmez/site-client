"use client";

import { useEffect } from "react";

import { socket } from "@/config/socket";
import { ERoomType } from "@/constants/rooms";

export const useSocketRoom = (value: string, roomType?: ERoomType) => {
  useEffect(() => {
    socket.emit("join_room", {
      roomType: roomType ?? ERoomType.SERVICE,
      value,
    });

    return () => {
      socket.emit("leave_room", {
        roomType: roomType ?? ERoomType.SERVICE,
        value,
      });
    };
  }, [value, roomType]);
};
