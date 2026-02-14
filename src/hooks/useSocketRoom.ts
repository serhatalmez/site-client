"use client";

import { ERoomType } from "@/features/app/constants/rooms";

import { useSocket } from "./useSocket";

export const useJoinRoom = (value: string, roomType?: ERoomType) => {
  useSocket({
    emit: "join_room",
    emitData: {
      roomType: roomType ?? ERoomType.SERVICE,
      value,
    },

    dependencies: [value, roomType],
  });

  return () => {
    useSocket({
      emit: "leave_room",
      emitData: {
        roomType: roomType ?? ERoomType.SERVICE,
        value,
      },
    });
  };
};
