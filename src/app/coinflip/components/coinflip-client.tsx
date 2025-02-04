"use client";

import { useShallow } from "zustand/react/shallow";

import {
  CoinflipCard,
  SpriteCacheInitializer,
} from "@/app/coinflip/components/card";
import { Header } from "@/app/coinflip/components/header";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { ECoinflipState } from "@/features/coinflip/constants";
import { generateSha256Hash } from "@/utils/generate-sha256-hash";
import { useCoinflipStore } from "@/features/coinflip/store";
import { useQuery } from "@tanstack/react-query";
import { getActiveCoinflips } from "@/features/coinflip/domain";
import { useEffect } from "react";
import { useSocket } from "@/hooks/useSocket";
import { ICoinflip } from "@/features/coinflip/types";

const CoinflipClient = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const { activeCoinflips } = useCoinflipStore();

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

  const handleClearAll = () => {
    useCoinflipStore.setState({
      activeCoinflips: activeCoinflips.filter((coinflip) => {
        const isCreatedByMe =
          coinflip.createdBy === me?.id ||
          coinflip.createdBy === generateSha256Hash(me?.id ?? "");

        return !(coinflip.state === ECoinflipState.FINISHED && isCreatedByMe);
      }),
    });
  };

  const { data: coinflips, isLoading } = useQuery({
    queryKey: ["GET_ACTIVE_COINFLIPS"],
    queryFn: getActiveCoinflips,
  });

  useEffect(() => {
    useCoinflipStore.setState({
      activeCoinflips: coinflips?.data ?? [],
    });
  }, [coinflips]);

  const updateCoinflip = (coinflip: ICoinflip) => {
    useCoinflipStore.setState((state) => {
      const coinflips = state.activeCoinflips;
      const index = coinflips.findIndex((b) => b.id === coinflip.id);

      if (index === -1) {
        return { activeCoinflips: [...coinflips, coinflip] };
      }

      coinflips[index] = coinflip;

      return { activeCoinflips: [...coinflips] };
    });
  };

  const addCoinflip = (coinflip: ICoinflip) => {
    useCoinflipStore.setState((state) => {
      return {
        activeCoinflips: [...state.activeCoinflips, coinflip],
      };
    });
  };

  useSocket({
    event: "game:coinflips:update",
    handler: updateCoinflip,
  });

  useSocket({
    event: "game:coinflips:create",
    handler: addCoinflip,
  });

  return (
    <div className="w-full main-padding">
      <Header />
      <SpriteCacheInitializer />
      <div className="mt-7">
        <div className="flex justify-between">
          <div className="text-xl font-semibold text-white">My Games</div>
          <Button
            variant={"secondary"}
            className="w-[5.4375rem]"
            onClick={() => handleClearAll()}
          >
            Clear All
          </Button>
        </div>

        <div className="mt-7 grid grid-cols-3 justify-center gap-12 max-[120rem]:gap-1 max-2xl:grid-cols-2 max-md:grid-cols-1">
          {!isLoading &&
            myGames.map((coinflip) => (
              <CoinflipCard coinflip={coinflip} key={coinflip.id} />
            ))}
        </div>
      </div>

      <div className="mt-7">
        <div className="text-xl font-semibold text-white">Open Games</div>
        <div className="mt-7 grid grid-cols-3 justify-center gap-12 max-[120rem]:gap-1 max-2xl:grid-cols-2 max-md:grid-cols-1">
          {!isLoading &&
            otherGames.map((coinflip) => (
              <CoinflipCard coinflip={coinflip} key={coinflip.id} />
            ))}
        </div>
      </div>
    </div>
  );
};

export default CoinflipClient;
