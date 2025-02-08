"use client";

import { useShallow } from "zustand/react/shallow";

import {
  CoinflipCard,
  SpriteCacheInitializer,
} from "@/app/coinflip/components/card";
import { Header } from "@/app/coinflip/components/header";
import { Button } from "@/components/ui/button";
import { useCoinflipContext } from "@/contexts/CoinflipContext";
import { useAppStore } from "@/features/app/store";
import { ECoinflipState } from "@/features/coinflip/constants";
import { generateSha256Hash } from "@/utils/generate-sha256-hash";

const CoinflipClient = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const { activeCoinflips, setActiveCoinflips } = useCoinflipContext();

  const myGames = activeCoinflips
    .filter((coinflip) => {
      const isCreatedByMe =
        coinflip.createdBy === me?.id ||
        coinflip.createdBy === generateSha256Hash(me?.id ?? "");

      return isCreatedByMe;
    })
    .sort((a, b) => {
      return b.joinCost - a.joinCost;
    });

  const otherGames = activeCoinflips
    .filter((coinflip) => {
      const isCreatedByMe =
        coinflip.createdBy === me?.id ||
        coinflip.createdBy === generateSha256Hash(me?.id ?? "");

      return !isCreatedByMe;
    })
    .sort((a, b) => {
      return b.joinCost - a.joinCost;
    });

  return (
    <div className="main-padding flex w-full flex-col gap-6">
      <Header />
      <SpriteCacheInitializer />
      <div className="flex flex-col gap-6">
        <div className="flex justify-between">
          <div className="text-xl font-semibold text-white">My Games</div>
          <Button
            variant={"secondary"}
            size={"md"}
            onClick={() =>
              setActiveCoinflips((prev) =>
                prev.filter((coinflip) => {
                  const isCreatedByMe =
                    coinflip.createdBy === me?.id ||
                    coinflip.createdBy === generateSha256Hash(me?.id ?? "");

                  return !(
                    coinflip.state === ECoinflipState.FINISHED && isCreatedByMe
                  );
                }),
              )
            }
          >
            Clear All
          </Button>
        </div>

        {myGames.length === 0 ? (
          <div className="flex w-full items-center justify-center rounded bg-dark-secondary p-3 text-lg text-foreground shadow-dark-secondary-box md:p-6">
            Your games will appear here, create one now!
          </div>
        ) : (
          <>
            <div className="grid grid-cols-3 justify-center gap-6 max-2xl:grid-cols-2 max-md:grid-cols-1">
              {myGames.map((coinflip) => (
                <CoinflipCard coinflip={coinflip} key={coinflip.id} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="flex flex-col gap-6">
        <div className="text-xl font-semibold text-white">Open Games</div>
        <div className="grid grid-cols-3 justify-center gap-6 max-2xl:grid-cols-2 max-md:grid-cols-1">
          {otherGames.map((coinflip) => (
            <CoinflipCard coinflip={coinflip} key={coinflip.id} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CoinflipClient;
