"use client";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import toast from "react-hot-toast";

export default function BattleNotFound() {
  const router = useRouter();

  useEffect(() => {
    toast.error("Battle not found.");
    router.replace("/battles");
  }, [router]);

  return null;
}
