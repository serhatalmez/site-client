// "use client";

// import { AnimatePresence, motion } from "framer-motion";

// import type { ICaseBattle } from "@/features/battles/types";

// import BattleTile from "./battle-tile";

// interface BattlesListProps {
//   battles: ICaseBattle[];
//   isHistory?: boolean;
// }

// export function BattlesList({ battles, isHistory }: BattlesListProps) {
//   return (
//     <AnimatePresence mode="popLayout">
//       <motion.div
//         className="flex w-full flex-col gap-3"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 0.3 }}
//       >
//         {battles.map((battle, index) => (
//           <motion.div
//             key={`battle-${battle.id}-${index}`}
//             initial={{ opacity: 0, y: -30 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{
//               delay: index * 0.025,
//               duration: 0.2,
//               ease: "circInOut",
//             }}
//             layout
//             layoutId={`battle-${battle.id}-${index}`}
//           >
//             <BattleTile battle={battle} isHistory={isHistory} />
//           </motion.div>
//         ))}
//       </motion.div>
//     </AnimatePresence>
//   );
// }

"use client";

import type { CaseBattleInterface } from "@/features/battles/types";

import BattleTile from "./battle-tile";

interface BattlesListProps {
  battles: CaseBattleInterface[];
  isHistory?: boolean;
}

export function BattlesList({ battles, isHistory }: BattlesListProps) {
  return (
    <div className="flex w-full flex-col gap-3">
      {battles.map((battle, index) => (
        <div key={`battle-${battle.id}-${index}`}>
          <BattleTile battle={battle} isHistory={isHistory} />
        </div>
      ))}
    </div>
  );
}
