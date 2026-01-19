"use client";
import { settings } from "@/utils/settings";
import { useRouter } from "next/navigation";
import DiceClient from "./components/dice-client";

const Dice = () => {
  const router = useRouter();
  const currentTheme = settings.themeName;
  if (currentTheme.disabledGames.includes("mines")) return router.push("/");

  return <DiceClient />;
};

export default Dice;
