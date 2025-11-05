import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { callBot, cancelBattle, joinBattle } from "@/features/battles/domain";
import type { DetailedBattleUserInterface } from "@/features/battles/types";
import Bot from "@/icons/bot.svg";
import Checkbox from "@/icons/check.svg";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { formatName } from "@/utils/format-name";

interface PreparingStateProps {
  battleId?: string;
  user?: DetailedBattleUserInterface;
  users?: DetailedBattleUserInterface[];
  localClientId?: string;
  isSelf?: boolean;
  joinPrice?: number;
  playerCount: number;
  slots: number;
  className?: string;
  isFunded?: boolean;
  percentFunded?: number;
}

const PreparingState: React.FC<PreparingStateProps> = ({
  battleId,
  user,
  users,
  localClientId,
  isSelf,
  joinPrice,
  playerCount,
  slots,
  className,
  isFunded,
  percentFunded,
}) => {
  const router = useRouter();

  const joinBattleMutation = useMutation({
    mutationFn: joinBattle,
  });

  const callBotsMutation = useMutation({
    mutationKey: ["callBots"],
    mutationFn: callBot,
  });

  const cancelBattleMutation = useMutation({
    mutationFn: cancelBattle,
  });

  if (!user) return null;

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
      if (isFunded) {
        joinBattleMutation.mutate({ id, seat: user.seat });
      } else {
        callBotsMutation.mutate({ id, seat: user.seat });
      }
    } else {
      joinBattleMutation.mutate({ id, seat: user.seat });
    }
  }

  function handleFillBotOnSeat() {
    if (!battleId || !user) return;

    const id = battleId;

    callBotsMutation.mutate({ id, seat: user.seat });
  }

  function handleFillBots() {
    if (!battleId || !user) return;

    callBotsMutation.mutate({ id: battleId });
  }

  const loading = joinBattleMutation.isPending || callBotsMutation.isPending;

  return (
    <div
      className={cn(
        "absolute z-30 select-none flex size-full items-center justify-center pointer-events-auto",
        className,
      )}
    >
      <div className="relative flex size-full items-center justify-center">
        {user.username ? (
          <div className="relative flex flex-col items-center gap-3 md:gap-6">
            {localClientId === user.id && isSelf && playerCount === 1 && (
              <Button
                variant="ghost"
                size="hug-sm"
                className="absolute -bottom-14 !font-medium"
                onClick={handleCancelBattle}
              >
                <Trans id="battles.cancel.battle">Cancel Battle</Trans>
              </Button>
            )}

            <Image
              src={
                user.avatar
                  ? user.avatar
                  : `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              loading="eager"
              alt="user avatar"
              className="size-12 rounded-2xl border-2 border-green-1 shadow-[0px_0px_37px_rgba(88,246,123,0.5)] md:size-[72px]"
              width={72}
              height={72}
            />

            <div className="text-balance text-center font-bold text-white max-md:text-xs md:text-base">
              {formatName(user.seat, user.id, user.username)}
            </div>

            {(!isSelf ||
              !(
                localClientId === user.id &&
                isSelf &&
                playerCount !== slots
              )) && (
              <div className="flex items-center gap-2 font-medium text-green-1 max-md:text-xs md:text-sm">
                <Checkbox className="size-4" />{" "}
                <Trans id="battles.ready">Ready</Trans>
              </div>
            )}

            {localClientId === user.id && isSelf && playerCount !== slots && (
              <Button
                loading={loading}
                onClick={handleFillBots}
                mobileSize={"sm"}
                className="max-md:!text-xs"
                size="hug-sm"
              >
                <Bot className="size-[18px] max-md:hidden" />
                <Trans id="battles.preparing.fill.bots">Fill Bots</Trans>
              </Button>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-3 md:gap-6">
            <Loader2 className=" size-10 animate-spin text-yellow-2 md:size-[72px]" />
            <div className="text-center text-xs font-medium text-light-3 md:text-base">
              <Trans id="battles.awaiting.player">Awaiting player</Trans>
            </div>
            {isSelf && isFunded && (
              <Button
                onClick={handleJoinBattle}
                size="hug-sm"
                className={cn(!isSelf && "md:min-w-24", "max-md:!text-xs")}
                mobileSize={"sm"}
                loading={loading}
              >
                <span className={cn(loading && "hidden")}>
                  <Trans id="battles.join">Join</Trans>
                </span>
              </Button>
            )}
            <Button
              onClick={isSelf ? handleFillBotOnSeat : handleJoinBattle}
              size="hug-sm"
              className={cn(!isSelf && "md:min-w-24", "max-md:!text-xs")}
              mobileSize={"sm"}
              loading={loading}
            >
              <span className={cn(loading && "hidden")}>
                {isSelf ? (
                  <Trans id="battles.fill.bots">Fill Bot</Trans>
                ) : (
                  <Trans id="battles.join">Join</Trans>
                )}
              </span>
            </Button>

            {!isSelf ||
              (isFunded && (
                <div
                  className={cn(
                    "flex items-center justify-center gap-1 text-xs font-bold text-white md:gap-2 md:text-base",
                    isFunded && "text-green-1",
                  )}
                >
                  <Coin className="size-3 md:size-4" />
                  <div>
                    {commafy(
                      isFunded
                        ? joinPrice! * (1 - percentFunded!)!
                        : joinPrice!,
                    )}
                  </div>
                </div>
              ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default PreparingState;
