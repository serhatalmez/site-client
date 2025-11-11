"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

import { ERoomType } from "@/features/app/constants/rooms";
import { useLeaveRoom } from "@/hooks/useSocketRoom";

export default function BattleNotFound({ id }: { id: string }) {
  const router = useRouter();
  const leave = useLeaveRoom(id, ERoomType.BATTLE);

  useEffect(() => {
    toast.error("Battle not found.");
    router.replace("/battles");
  }, [router]);

  return null;
}
