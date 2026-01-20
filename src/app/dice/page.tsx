"use client";
import { settings } from "@/utils/settings";
import { useRouter } from "next/navigation";
import DiceClient from "./components/dice-client";

const Dice = () => {
  const router = useRouter();
  const currentTheme = settings.theme;
  if (currentTheme.disabledGames.includes("dice")) return router.push("/");

  return <DiceClient />;
};

export default Dice;
