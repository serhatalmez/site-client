export type VolatilityLevel = "L" | "M" | "H" | "E";

export function getVolatilityLevel(volatility: number): VolatilityLevel {
  if (volatility < 0.25) return "L";
  if (volatility < 0.5) return "M";
  if (volatility < 0.75) return "H";
  return "E";
}

export const VOLATILITY_LEVELS: VolatilityLevel[] = ["L", "M", "H", "E"];

export function getVolatilityIndex(volatility: number): number {
  const level = getVolatilityLevel(volatility);
  return VOLATILITY_LEVELS.indexOf(level);
}

export const VOLATILITY_COLORS: Record<VolatilityLevel, string> = {
  L: "bg-green-1",
  M: "bg-yellow-1",
  H: "bg-yellow-3",
  E: "bg-red-1",
};
