import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { EBattleMode } from "@/features/battles/constants";
import { callBot, joinBattle } from "@/features/battles/domain";
import type { IBattleUser } from "@/features/battles/types";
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
}

const PreparingState: React.FC<PreparingStateProps> = ({
  id,
  user,
  isSelf,
  joinPrice,
  mode,
  playerMode,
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
    <div className="absolute z-20 flex size-full items-center justify-center">
      {/* <div
        className={twMerge(
          "absolute size-32 rounded-full blur-2xl max-md:size-18 pointer-events-none",
          user.displayName ? "bg-green-500/30" : "bg-yellow-2/30",
        )}
      /> */}
      <div className="relative flex size-full items-center justify-center">
        {user.seat !== 0 &&
          (mode === EBattleMode.GROUP ? (
            <Icons.Seperator className="absolute left-0 h-full w-7 max-md:hidden" />
          ) : playerMode === "TWO_V_TWO" ? (
            user.seat === 2 && (
              <>
                <Icons.Versus
                  className={cn("absolute left-0 h-full w-7 max-md:hidden")}
                />
                <Icons.versusMobile
                  className={cn(
                    "absolute -left-3.5 h-full w-7 hidden max-md:block top-1/2",
                  )}
                />
              </>
            )
          ) : (
            <>
              <Icons.Versus
                className={cn("absolute left-0 h-full w-7 max-md:hidden")}
              />
              <Icons.versusMobile
                className={cn(
                  "absolute -left-3.5 h-full w-7 hidden max-md:block top-1/2",
                )}
              />
            </>
          ))}
        {user?.displayName ? (
          <div className="flex flex-col items-center gap-6 max-md:gap-3">
            <Image
              src={
                user.avatar
                  ? user.avatar
                  : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              alt="user avatar"
              width={72}
              height={72}
              className="rounded-2xl border border-green-1 shadow-green-glow max-md:size-12 max-md:rounded-lg"
            />

            <span className="text-base font-bold text-white max-md:text-xs">
              {formatName(user.seat, user.id, user.displayName)}
            </span>
            <span className="flex items-center gap-2 text-sm font-medium text-green-1 max-md:text-xs">
              <Icons.Checkbox className="size-4" /> Ready
            </span>
            {isSelf && user.avatar && (
              <Button
                variant="ghost"
                className="absolute bottom-4 max-md:text-[10px]"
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
              <span className="flex items-center justify-center gap-2 text-base font-bold text-white max-md:gap-1 max-md:text-xs">
                <Icons.Coin className=" size-4 max-md:size-3" />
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
