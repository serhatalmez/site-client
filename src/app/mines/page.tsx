'use client';
import MinesClient from "@/app/mines/game/mines-client";
import { getSiteTheme } from "@/utils/get-theme";
import { useRouter } from "next/navigation";

export default function Mines() {
  const router = useRouter();
  const currentTheme = getSiteTheme();
  if (currentTheme.disabledGames.includes("mines")) return router.push("/");

  return (
    <>
      <MinesClient />
    </>
  );
}
