import type { IBattleUser } from "@/features/battles/types";

const calculateTotalWon = (user: IBattleUser) => {
  return user.drops.reduce((acc, drop) => {
    return acc + drop;
  });
};

export { calculateTotalWon };
