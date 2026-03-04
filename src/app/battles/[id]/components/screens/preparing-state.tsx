import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { Check, Loader, Loader2 } from "lucide-react";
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
import BattleUserDisplay from "./battle-user-display";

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
        "z-30 flex w-full items-center justify-center flex-col gap-4 relative h-[200px] md:h-[350px]",
        className,
      )}
    >
      <div
        className={cn(
          "pointer-events-none size-64 bg-radient-circle-c to-transparent absolute rounded-full",
          user.username ? "from-green-1/10" : "from-light-3/10",
        )}
        style={{
          WebkitMask:
            "radial-gradient(circle at 50% 50%, black -25%, transparent 60%)",
          mask: "radial-gradient(circle at 50% 50%, black -25%, transparent 60%)",
        }}
      />
      <div className="flex flex-col items-center justify-center uppercase">
        <span
          className={cn(
            user.username ? "text-green-1" : "text-light-3",
            "font-bold text-2xl",
          )}
        >
          {user.username ? (
            <Trans id="battles.preparing.ready">Ready</Trans>
          ) : (
            <Trans id="battles.preparing.waiting">Waiting</Trans>
          )}
        </span>
        {/* <span className="text-light-1 font-semibold text-xs mt-0.5">
          {user.username ? (
            <Trans id="battles.preparing.player.ready">For Battle</Trans>
          ) : (
            <Trans id="battles.preparing.player.joining">For Player</Trans>
          )}
        </span> */}
        {user.username ? (
          <Check className="mt-4 size-8 text-green-1 relative z-10" />
        ) : (
          <Loader
            className={cn(
              user.username ? "text-green-1" : "text-light-3",
              "size-8 mt-4 animate-slow-spin relative z-10",
            )}
          />
        )}
      </div>
      {user.username ? (
        <div className="absolute left-0 w-full top-[60%] mt-6 flex flex-col items-center gap-2 md:gap-4 z-40 px-2">
          {localClientId === user.id && isSelf && playerCount !== slots && (
            <Button
              loading={loading}
              onClick={handleFillBots}
              variant={"green"}
              className="max-md:text-xs! relative z-50"
              size="sm"
            >
              <Bot className="size-[18px] max-md:hidden" />
              <Trans id="battles.preparing.fill.bots">Fill Bots</Trans>
            </Button>
          )}

          {localClientId === user.id && isSelf && playerCount === 1 && (
            <Button
              variant="link"
              className="font-medium! p-2 relative z-50"
              onClick={handleCancelBattle}
            >
              <Trans id="battles.cancel.battle">Cancel Battle</Trans>
            </Button>
          )}
        </div>
      ) : (
        <div className="absolute left-0 w-full top-[60%] mt-6 flex flex-col items-center gap-2 md:gap-4 z-40 px-2">
          {/* {isSelf && isFunded && (
            <Button
              onClick={handleJoinBattle}
              size="sm"
              className={cn(!isSelf && "md:min-w-24", "max-md:text-xs!")}
              loading={loading}
            >
              <span className={cn(loading && "hidden")}>
                <Trans id="battles.join">Join</Trans>
              </span>
            </Button>
          )} */}
          <Button
            onClick={isSelf ? handleFillBotOnSeat : handleJoinBattle}
            size="sm"
            className={cn("max-md:text-xs! px-4 relative z-50")}
            loading={loading}
          >
            {isSelf ? (
              <Trans id="battles.fill.bots">Fill Bot</Trans>
            ) : (
              <>
                <Trans id="battles.join_for">Join</Trans>{" "}
                <span className="inline-flex items-center">
                  <Coin className="mr-1 size-3" />
                  {commafy(joinPrice!)}
                </span>
              </>
            )}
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
                    isFunded ? joinPrice! * (1 - percentFunded!)! : joinPrice!,
                  )}
                </div>
              </div>
            ))}
        </div>
      )}
    </div>
  );
};

export default PreparingState;
