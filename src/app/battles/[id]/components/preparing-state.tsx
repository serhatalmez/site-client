import { useMutation } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { callBot, joinBattle } from "@/features/battles/domain";
import type { IBattleUser } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

interface PreparingStateProps {
  id?: string;
  user?: IBattleUser;
  isSelf?: boolean;
  joinPrice?: number;
}

const PreparingState: React.FC<PreparingStateProps> = ({
  id,
  user,
  isSelf,
  joinPrice,
}) => {
  const joinBattleMutaton = useMutation({
    mutationFn: joinBattle,
  });

  const callBotsMutation = useMutation({
    mutationFn: callBot,
  });

  const loading = joinBattleMutaton.isPending || callBotsMutation.isPending;

  if (!user) return null;

  return (
    <div className="absolute z-20 flex items-center justify-center">
      <div
        className={twMerge(
          "absolute size-32 rounded-full blur-2xl max-md:size-18 pointer-events-none",
          user.displayName ? "bg-green-500/30" : "bg-yellow-2/30",
        )}
      />

      {user?.displayName ? (
        <div className="flex items-center gap-2 text-green-500">
          <p className="text-lg max-md:text-xs">Ready</p>
          <CheckCircle className="size-4" />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4 max-md:gap-1">
          <Button
            onClick={() => {
              if (!id) return;

              if (isSelf) {
                callBotsMutation.mutate({ id, seat: user.seat });
              } else {
                joinBattleMutaton.mutate({ id, seat: user.seat });
              }
            }}
            className="w-32 max-md:max-h-6 max-md:max-w-16 max-md:text-xs"
            size="sm"
            loading={loading}
          >
            {isSelf ? "Call Bot" : "Join"}
          </Button>

          {isSelf && (
            <span className="flex items-center justify-center gap-2 text-lg text-white max-md:gap-1 max-md:text-xs">
              <Icons.Coin className="size-5 max-md:size-3" />
              <span>{commafy(joinPrice)}</span>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default PreparingState;
