import { motion } from "framer-motion";

import { Icons } from "@/constants/icons";
import type { IBattleUser } from "@/features/battles/types";

type TieBreakerProps = {
  scope: React.RefObject<HTMLDivElement>;
  tieBreakerX: number;
  users: IBattleUser[];
};

export const TieBreaker: React.FC<TieBreakerProps> = ({
  scope,
  tieBreakerX,
  users,
}) => (
  <div className="mask-me relative mb-4 flex h-12 w-full items-center justify-center overflow-hidden rounded-r-md bg-gray-light/40">
    <Icons.SpinnerSelector className="absolute top-0 z-20 size-12 opacity-85" />
    <motion.div
      className="absolute left-1/2 flex -translate-x-[800px] items-center gap-2"
      id="tie-breaker-tiles"
      ref={scope}
      style={{ x: tieBreakerX }}
    >
      {/* {users?.map((user, index) => (
        <TieBreakerTile
          key={`tie-breaker-tile-${index}`}
          user={user}
          index={index}
        />
      ))} */}
    </motion.div>
  </div>
);
