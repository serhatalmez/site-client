"use client";
import MinesClient from "@/app/mines/game/mines-client";
import { settings } from "@/utils/settings";
import { useRouter } from "next/navigation";

export default function Mines() {
  const router = useRouter();
  const currentTheme = settings.theme;
  if (currentTheme.disabledGames.includes("mines")) return router.push("/");

  return (
    <>
      <MinesClient />
    </>
  );
}
