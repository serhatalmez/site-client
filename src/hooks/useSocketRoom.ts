"use client";

import { ERoomType } from "@/constants/rooms";

import { useSocket } from "./useSocket";

export const useSocketRoom = (value: string, roomType?: ERoomType) => {
  useSocket({
    emit: "join_room",
    emitData: {
      roomType: roomType ?? ERoomType.SERVICE,
      value,
    },
    dependencies: [value, roomType],
  });
};
