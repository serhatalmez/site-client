import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { EBattleMode } from "@/features/battles/constants";
import { callBot, cancelBattle, joinBattle } from "@/features/battles/domain";
import type { IBattleUser, ICaseBattle } from "@/features/battles/types";
import Checkbox from "@/icons/check.svg";
import Coin from "@/icons/coin.svg";
import Seperator from "@/icons/seperator.svg";
import Versus from "@/icons/versus.svg";
import VersusMobile from "@/icons/versus-mobile.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { formatName } from "@/utils/format-name";

interface PreparingStateProps {
  id?: string;
  user?: IBattleUser;
  isSelf?: boolean;
  joinPrice?: number;
  mode: EBattleMode;
  playerMode: EBattlePlayerMode;
  battle: ICaseBattle;
  hasPlayers: boolean;
}

const PreparingState: React.FC<PreparingStateProps> = ({
  id,
  user,
  isSelf,
  joinPrice,
  mode,
  playerMode,
  battle,
  hasPlayers,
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

  function handleCancelBattle() {
    if (!id) return;

    if (isSelf) {
      cancelBattleMutation.mutate(id, {
        onSuccess: () => {
          router.push("/battles");
        },
      });
    }
  }

  function handleJoinBattle() {
    if (!id || !user) return;

    if (isSelf) {
      callBotsMutation.mutate({ id, seat: user.seat });
    } else {
      joinBattleMutation.mutate({ id, seat: user.seat });
    }
  }

  const loading = joinBattleMutation.isPending || callBotsMutation.isPending;

  if (!user) return null;

  return (
    <div className="absolute z-20 flex size-full items-center justify-center">
      <div className="relative flex size-full items-center justify-center">
        {user.seat !== 0 &&
          (mode === EBattleMode.GROUP ? (
            <Seperator className="absolute left-0 h-full w-7 max-md:hidden" />
          ) : playerMode === "TWO_V_TWO" ? (
            user.seat === 2 && (
              <>
                <Versus
                  className={cn("absolute left-0 h-full w-7 max-md:hidden")}
                />
                <VersusMobile
                  className={cn(
                    "absolute -left-3.5 h-full w-7 hidden max-md:block top-1/2",
                  )}
                />
              </>
            )
          ) : (
            <>
              <Versus
                className={cn("absolute left-0 h-full w-7 max-md:hidden")}
              />
              <VersusMobile
                className={cn(
                  "absolute -left-3.5 h-full w-7 hidden max-md:block top-1/2",
                )}
              />
            </>
          ))}
        {user?.displayName ? (
          <div className="flex flex-col items-center gap-6 max-md:gap-3">
            <div className="flex items-center justify-center overflow-hidden rounded-2xl border border-green-1 shadow-green-glow max-md:size-12 max-md:rounded-lg">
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

            <span className="text-balance text-center text-base font-bold text-white max-md:text-xs">
              {formatName(user.seat, user.id, user.displayName)}
            </span>
            <span className="flex items-center gap-2 text-sm font-medium text-green-1 max-md:text-xs">
              <Checkbox className="size-4" /> Ready
            </span>
            {isSelf && user.avatar && (
              <Button
                variant="ghost"
                className={cn(`absolute bottom-6 max-md:text-[10px]`)}
                disabled={hasPlayers}
                onClick={handleCancelBattle}
              >
                Cancel Battle
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-6 max-md:gap-3">
            <Loader2 className="size-[72px] animate-spin text-gold-main max-md:size-12" />
            <span className="text-light-2 max-md:text-center max-md:text-[10px]">
              Awaiting player
            </span>
            <Button
              onClick={handleJoinBattle}
              className="w-32 max-md:max-h-6 max-md:max-w-16 max-md:text-xs"
              size="sm"
              loading={loading}
            >
              {isSelf ? "Call Bot" : "Join"}
            </Button>

            {isSelf && (
              <span className="flex items-center justify-center gap-2 text-base font-bold text-white max-md:gap-1 max-md:text-xs">
                <Coin className=" size-4 max-md:size-3" />
                <span>{commafy(joinPrice)}</span>
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default PreparingState;
