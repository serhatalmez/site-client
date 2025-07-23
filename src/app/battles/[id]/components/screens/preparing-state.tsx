import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { BattleStates } from "@/features/battles/constants";
import { callBot, cancelBattle, joinBattle } from "@/features/battles/domain";
import type { DetailedBattleUserInterface } from "@/features/battles/types";
import Checkbox from "@/icons/check.svg";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { formatName } from "@/utils/format-name";

interface PreparingStateProps {
  battleId?: string;
  user?: DetailedBattleUserInterface;
  isSelf?: boolean;
  joinPrice?: number;
  hasPlayers: boolean | undefined;
  currentBattleState: BattleStates;
  className?: string;
}

const PreparingState: React.FC<PreparingStateProps> = ({
  battleId,
  user,
  isSelf,
  joinPrice,
  hasPlayers,
  currentBattleState,
  className,
}) => {
  const router = useRouter();

  const joinBattleMutation = useMutation({
    mutationFn: joinBattle,
  });

  const callBotsMutation = useMutation({
    mutationFn: callBot,
  });

  const cancelBattleMutation = useMutation({
    mutationFn: cancelBattle,
  });

  if (!user || currentBattleState !== BattleStates.PREPARING) return null;

  function handleCancelBattle() {
    if (!battleId) return;

    if (isSelf) {
      cancelBattleMutation.mutate(battleId, {
        onSuccess: () => {
          router.push("/battles");
        },
      });
    }
  }

  function handleJoinBattle() {
    if (!battleId || !user) return;

    const id = battleId;

    if (isSelf) {
      callBotsMutation.mutate({ id, seat: user.seat });
    } else {
      joinBattleMutation.mutate({ id, seat: user.seat });
    }
  }

  const loading = joinBattleMutation.isPending || callBotsMutation.isPending;

  return (
    <div
      className={cn(
        "absolute z-30 flex size-full items-center justify-center",
        className,
      )}
    >
      <div className="relative flex size-full items-center justify-center">
        {user.username ? (
          <div className="flex flex-col items-center gap-3 md:gap-6">
            <div className="flex size-12 items-center justify-center overflow-hidden rounded-lg border border-green-1 shadow-[0px_0px_37px_rgba(88,246,123,0.5)] md:size-[72px]">
              <Image
                src={
                  user.avatar
                    ? user.avatar
                    : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
                }
                alt="user avatar"
                width={72}
                height={72}
              />
            </div>

            <div className="text-balance text-center font-bold text-white max-md:text-xs md:text-base">
              {formatName(user.seat, user.id, user.username)}
            </div>

            <div className="flex items-center gap-2 font-medium text-green-1 max-md:text-xs md:text-sm">
              <Checkbox className="size-4" /> Ready
            </div>

            {isSelf && user.avatar && (
              <Button
                variant="ghost"
                className={cn(
                  `absolute size-auto p-2 md:px-4 md:py-3 bottom-6 text-[10px] md:text-sm opacity-50 hover:opacity-100 transition-all`,
                )}
                disabled={hasPlayers}
                onClick={handleCancelBattle}
              >
                Cancel Battle
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 md:gap-6">
            <Loader2 className=" size-10 animate-spin text-yellow-2 md:size-[72px]" />
            <div className="text-center text-xs font-medium text-light-3 md:text-base">
              Awaiting player
            </div>
            <Button
              onClick={handleJoinBattle}
              className="h-6 w-16 max-md:text-[10px] md:h-8 md:w-32"
              size="sm"
              loading={loading}
            >
              <span className={cn(loading && "hidden")}>
                {isSelf ? "Call Bot" : "Join"}
              </span>
            </Button>

            {isSelf && (
              <div className="flex items-center justify-center gap-1 text-xs font-bold text-white md:gap-2 md:text-base">
                <Coin className="size-3 md:size-4" />
                <div>{commafy(joinPrice)}</div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PreparingState;
