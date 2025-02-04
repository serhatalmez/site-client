import { useMutation } from "@tanstack/react-query";
import { CheckCircle } from "lucide-react";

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
    <div className="absolute z-20">
      {user?.displayName ? (
        <div className="flex flex-col items-center gap-2">
          <p className="text-3xl font-bold text-green-500">Ready</p>
          <CheckCircle className="size-6 text-green-500" />
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4">
          {isSelf && (
            <span className="flex items-center justify-center gap-2 text-2xl  font-semibold text-white">
              <Icons.Coin className="size-6" />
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
          >
            {isSelf ? "Call Bot" : "Join"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PreparingState;
