import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { callBot, joinBattle } from "@/features/battles/domain";
import type { IBattleUser } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";
import { useMutation } from "@tanstack/react-query";
import { useMemo } from "react";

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
    <div className="absolute z-20 max-md:scale-75">
      {user?.displayName ? (
        <Button className="w-32" variant="deposit" shadows="deposit" disabled>
          Ready
        </Button>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4">
          {!isSelf && (
            <span className="flex items-center justify-center gap-2 font-semibold text-primary">
              <Icons.Coin />
              <span>{commafy(joinPrice)}</span>
            </span>
          )}

          <Button
            onClick={() => {
              if (!id) return;

              if (isSelf) {
                callBotsMutation.mutate({ id, seat: user.seat });
              } else {
                joinBattleMutaton.mutate({ id, seat: user.seat });
              }
            }}
            className="w-32 font-semibold"
            loading={loading}
            shadows={"gold"}
          >
            {isSelf ? "Call Bot" : "Join"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PreparingState;
