'use client';
import { getSiteTheme } from "@/utils/get-theme";
import { useRouter } from "next/navigation";
import DiceClient from "./components/dice-client";

const Dice = () => {
  const router = useRouter();
  const currentTheme = getSiteTheme();
  if (currentTheme.disabledGames.includes("mines")) return router.push("/");


  return <DiceClient />;
}

export default Dice;