import { Trans } from "@lingui/react/macro";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

import AnimatedNumber from "@/components/animated-number";
import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { BattleStates, BOT_COLORS } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
import type { CaseBattleInterface } from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import Replay from "@/icons/refresh.svg";

import { CoinDisplayer } from "@/components/coin-displayer";
import DisplayUser from "@/components/display-user";
import { Badge } from "@/components/ui/badge";
import UserAvatar from "@/components/user-avatar";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";

function BattleFinished({
  battle,
  currentState,
  handleReplayBattle,
}: {
  battle: CaseBattleInterface;
  currentState: BattleStates;
  handleReplayBattle: () => void;
}) {
  const router = useRouter();
  const hasPlayedRef = React.useRef(false);

  const createSameBattle = () => {
    if (!battle) return;

    useBattlesStore.setState({
      selectedCases: battle.cases || [],
      selectedVersus: battle.userMode,
      selectedMode: battle.battleMode,
      isGoldenSpin: battle.isGoldenSpin,
      isFastSpin: battle.isFastSpin,
      isPrivate: battle.isPrivate,
      isCrazy: battle.isCrazy,
      isFunded: battle.isFunded,
      discountPercentage: battle.percentPaid ? 1 - battle.percentPaid : 0,
      fundedPercentage: battle.fundedPercentage || 0,
      isDiscounted: battle.percentPaid !== 1,
    });

    router.push(`/battles/create`);
  };

  useEffect(() => {
    if (!hasPlayedRef.current && currentState === BattleStates.FINISHED) {
      soundManager.play(SOUND_KEYS.WIN);
      hasPlayedRef.current = true;
    }

    return () => {
      hasPlayedRef.current = false;
    };
  }, [currentState]);

  const winnerUsers = battle.users.filter((user) =>
    battle.winners?.winningTeamUsers.includes(user.id),
  );

  return (
    <div
      className={`absolute z-20 flex size-full flex-col items-center justify-center gap-6 bg-[#162722]`}
    >
      <div className="bg-radial absolute inset-0 left-1/2 top-48 size-96 -translate-x-1/2 rounded-full from-green-1/60 via-transparent to-green-1/30 blur-2xl" />
      <div className="flex animate-fade-in-up flex-col items-center gap-5 opacity-0">
        {battle.winners && (
          <div
            className={cn(
              "z-100 flex items-center gap-8 text-sm font-semibold text-white",
              winnerUsers.length > 2 && "flex-wrap justify-center",
              "flex-wrap justify-center",
            )}
          >
            {winnerUsers.map((user, index) => (
              <div className="flex flex-col items-center gap-3" key={user.id}>
                <div className="flex flex-col items-center gap-1">
                  <div className="flex size-14 min-h-14 min-w-14 items-center justify-center">
                    <div className="relative flex size-14 items-center justify-center">
                      <div className="absolute left-0 top-0 size-14 rounded-full border border-green-5 opacity-10"></div>
                      <div className="relative z-50 flex size-11 items-center justify-center rounded-full border-2 border-green-5">
                        <div className="absolute left-1.5 top-1.5 size-7 rounded-full bg-green-5 blur-md"></div>
                        <UserAvatar
                          imageSrc={user.avatar}
                          alt={
                            user.isBot
                              ? botToName(user.seat)
                              : user.username || "User Avatar"
                          }
                          className={cn(
                            "size-9 rounded-full bg-dark-2 text-light-1",
                            user.isBot &&
                              BOT_COLORS[user.seat % BOT_COLORS.length],
                          )}
                          size={36}
                          facehashSize={36}
                        />
                      </div>
                    </div>
                  </div>
                  <DisplayUser
                    user={user}
                    className="flex items-center gap-2"
                    avatar={false}
                  />
                </div>
                <Badge variant="green">
                  <CoinDisplayer
                    amount={battle.winners?.amountPerUser || 0}
                    size={"sm"}
                    className="gap-1"
                  />
                </Badge>
              </div>
            ))}
          </div>
        )}
      </div>

      <span className="flex gap-1 text-xs font-semibold text-[#D9E0F4]">
        <span>WON WITH A</span>
        <span className="text-green-5">
          <AnimatedNumber value={31} />
          {"%"}
        </span>
        <span>CHANCE</span>
      </span>

      <Button onClick={createSameBattle} variant="green" className="gap-2">
        <Trans id="battle.finished.recreate_battle">Recreate Battle</Trans>

        <CoinDisplayer
          amount={
            battle.joinCost * (1 - (battle.isFunded ? battle.percentFunded : 0))
          }
          className="gap-1 text-black"
        />
      </Button>
      <Button onClick={handleReplayBattle} variant="link" className="gap-2">
        <Replay className="size-4" />
        <Trans id="battle.finished.replay_battle">Replay Battle</Trans>
      </Button>
      <div
        className="-top-26 absolute size-36 rounded-full from-green-1/60 to-transparent bg-radient-circle-c"
        style={{
          WebkitMask:
            "radial-gradient(circle at 50% 50%, black -25%, transparent 60%)",
          mask: "radial-gradient(circle at 50% 50%, black -25%, transparent 60%)",
        }}
      />
    </div>
  );
}

export default BattleFinished;
