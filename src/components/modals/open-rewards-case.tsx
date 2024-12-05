/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import React, { useEffect, useReducer, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import ItemCard from "@/app/battles/components/item-card";
import Spinner from "@/app/battles/components/spinner";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";
import { useAppStore } from "@/features/app/store";
import type {
  IBattleUser,
  ICase,
  ICaseSkin,
  RankCaseResponse,
  SoloCase,
} from "@/features/battles/types";
import { getPriceColor } from "@/utils/price-to-color";

// Constants
const ASSETS = {
  DEFAULT_IMAGE: "/assets/img/app/chips-large.png",
  RAKEBACK_CASE: "/assets/v2/rewards/rakecase.png",
  CASE_IMAGE: "/assets/img/rewards/case-image.png",
  getRankCaseImage: (rank: string) =>
    `/assets/v2/rewards/${rank.toLowerCase()}.png`,
} as const;

// Types
type SpinnerState = "PREPARING" | "SPINNING" | "FINISHED";

interface CaseState {
  currentRound: number;
  crate?: ICase;
  winningItem?: ICaseSkin;
  spinnerState: SpinnerState;
  isLoading: boolean;
  error: string | null;
  hasViewedContents: boolean;
}

type CaseAction =
  | { type: "RESET_STATE" }
  | { type: "SET_CASE"; payload: ICase }
  | { type: "START_SPIN"; payload: { crate: ICase; winningItem: ICaseSkin } }
  | { type: "SET_ERROR"; payload: string }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_VIEWED_CONTENTS" };

// Helpers
const formatItemData = (item: any): ICaseSkin => {
  const ticketStart = Number(item.ticketStart);
  const ticketEnd = Number(item.ticketEnd);

  return {
    id: Number(item.id),
    ticketStart,
    ticketEnd,
    price: Number(item.price),
    name: String(item.name).toUpperCase(),
    imageUrl: `/assets/img/rewards/COINS/${item.id}.webp`,
    odds: parseFloat(((ticketEnd - ticketStart) / 100000).toFixed(2)),
    rarity: "rare",
  };
};

const formatCaseData = (caseData: any): ICase => {
  const items = Array.isArray(caseData.items)
    ? caseData.items.map((item: { price: number }) => ({
        ...formatItemData(item),
        color: getPriceColor(item.price, caseData.items),
      }))
    : [];

  return {
    id: Number(caseData.id.toString().split("_")[0]),
    name: "RANK CASE",
    imageUrl: ASSETS.CASE_IMAGE,
    price: Number(caseData.price),
    type: "rankcase",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    skins: items,
    rarity: "rare",
  };
};

const formatRankCaseData = (responseData: RankCaseResponse["data"]): ICase => {
  const { caseInfo, items } = responseData;

  const formattedSkins: ICaseSkin[] = items.map((item) => ({
    id: item.id,
    name: item.name,
    imageUrl: item.imageUrl,
    price: item.price,
    ticketStart: item.ticketStart,
    ticketEnd: item.ticketEnd,
    odds: item.odds,
    rarity: "rare",
    color: getPriceColor(item.price, items),
  }));

  return {
    id: caseInfo.id,
    name: caseInfo.name,
    imageUrl: caseInfo.imageUrl,
    price: caseInfo.price,
    type: caseInfo.type,
    createdAt: caseInfo.createdAt,
    updatedAt: caseInfo.updatedAt,
    skins: formattedSkins,
  };
};

// Reducer
const caseReducer = (state: CaseState, action: CaseAction): CaseState => {
  switch (action.type) {
    case "RESET_STATE":
      return {
        currentRound: -1,
        spinnerState: "PREPARING",
        isLoading: false,
        error: null,
        hasViewedContents: false,
        crate: undefined,
        winningItem: undefined,
      };
    case "SET_CASE":
      return {
        ...state,
        crate: action.payload,
        hasViewedContents: true,
      };
    case "START_SPIN":
      return {
        ...state,
        crate: action.payload.crate,
        winningItem: action.payload.winningItem,
        currentRound: 0,
        spinnerState: "SPINNING",
      };
    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        spinnerState: "PREPARING",
        isLoading: false,
      };
    case "SET_LOADING":
      return {
        ...state,
        isLoading: action.payload,
        error: null,
      };
    case "SET_VIEWED_CONTENTS":
      return {
        ...state,
        hasViewedContents: true,
      };
    default:
      return state;
  }
};

const formatRankWinningItem = (item: SoloCase["items"][0]): ICaseSkin => {
  return {
    id: item.id,
    name: item.name,
    imageUrl: item.imageUrl,
    price: item.price,
    ticketStart: item.ticketStart,
    ticketEnd: item.ticketEnd,
    odds: parseFloat(
      (((item.ticketEnd - item.ticketStart) / 100000) * 100).toFixed(2),
    ),
    rarity: "rare",
  };
};

const OpenRewardCase = () => {
  const getCaseImage = () => {
    const rankData = data[EModalType.OPEN_REWARD_CASE]?.rank;
    return rankData ? ASSETS.getRankCaseImage(rankData) : ASSETS.RAKEBACK_CASE;
  };

  const { openedModals, toggleModal, data } = useModalContext();
  const { redeemRakeCaseForUser, redeemRankCaseForUser } = useRewardContext();
  const [rakebackTimerMS, setRakeBackTimerMS] = useState<number>(0);
  const timeLeftRake = Math.max(0, Math.floor(rakebackTimerMS / 1000));
  const { playSound } = useAppStore(
    useShallow((state) => ({ me: state.me, playSound: state.playSound })),
  );
  const [state, dispatch] = useReducer(caseReducer, {
    currentRound: -1,
    spinnerState: "PREPARING",
    isLoading: false,
    error: null,
    hasViewedContents: false,
  });

  useEffect(() => {
    if (!data[EModalType.OPEN_REWARD_CASE]) return;

    dispatch({ type: "RESET_STATE" });

    try {
      const responseData = data[EModalType.OPEN_REWARD_CASE].response.data;
      const now = new Date().getTime();
      const openTime = new Date(responseData.timer).getTime();
      const timeDiff = Math.max(0, openTime - now);

      setRakeBackTimerMS(timeDiff);

      if (data[EModalType.OPEN_REWARD_CASE].rank) {
        const formattedCase = formatRankCaseData(responseData);
        dispatch({ type: "SET_CASE", payload: formattedCase });
      } else {
        const formattedCase = formatCaseData(responseData.rakeCase);
        dispatch({ type: "SET_CASE", payload: formattedCase });
      }
    } catch {
      dispatch({ type: "SET_ERROR", payload: "Error loading case data" });
    }
  }, [data]);

  const openRankCase = async () => {
    if (!state.crate || state.isLoading) return;

    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const responseData = data[EModalType.OPEN_REWARD_CASE].response.data;
      const response = await redeemRankCaseForUser(responseData.caseInfo.id);
      const formattedWinningItem = formatRankWinningItem(
        response.data.items[0],
      );

      dispatch({
        type: "START_SPIN",
        payload: {
          crate: state.crate,
          winningItem: formattedWinningItem,
        },
      });
    } catch (err) {
      dispatch({
        type: "SET_ERROR",
        payload: "Failed to open case. Please try again.",
      });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const openRakebackCase = async () => {
    if (!state.crate || state.isLoading) return;

    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await redeemRakeCaseForUser();
      const { skin } = response.data.redeemedAmount;
      const formattedWinningItem = formatItemData(skin);

      dispatch({
        type: "START_SPIN",
        payload: {
          crate: state.crate,
          winningItem: formattedWinningItem,
        },
      });
    } finally {
      dispatch({ type: "SET_LOADING", payload: false });
    }
  };

  const mockUser: IBattleUser = {
    id: "0",
    displayName: "a",
    avatar: "",
    xp: 1,
    team: 0,
    drops: [],
  } as unknown as IBattleUser;

  return (
    <Modal
      className="md:animate-popup fixed left-1/2 top-1/2 z-50 w-full max-w-[95vw] -translate-x-1/2 -translate-y-1/2 md:max-w-[90vw] lg:max-w-[1640px]"
      isOpen={openedModals.OPEN_REWARD_CASE === true}
      onClose={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
      showHeader={false}
    >
      <div className="flex flex-col overflow-hidden lg:flex-row lg:items-stretch">
        {/* Left Section with Case Display */}
        <div className="w-full border-b border-zinc-800 lg:w-1/3 lg:border-b-0 lg:border-r">
          <div className="relative flex min-h-[240px] w-full items-center justify-center overflow-hidden lg:h-full">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/20" />
            <div className="pointer-events-none absolute -left-8 top-0 size-full bg-[url('/assets/img/rewards/rewards-background.png')] bg-cover bg-top bg-no-repeat opacity-10" />

            <div className="z-20 flex flex-col items-center justify-center space-y-4 p-4">
              <h2 className="text-xl font-bold text-white sm:text-2xl">
                {data[EModalType.OPEN_REWARD_CASE]?.rank
                  ? data[EModalType.OPEN_REWARD_CASE].rank
                      .charAt(0)
                      .toUpperCase() +
                    data[EModalType.OPEN_REWARD_CASE].rank.slice(1)
                  : "Rakeback Case"}
              </h2>
              <Image
                src={getCaseImage()}
                alt="Rakeback Case"
                width={200}
                height={150}
                className="w-40 sm:w-48 lg:w-64"
              />
              {state.hasViewedContents && state.spinnerState !== "FINISHED" && (
                <Button
                  onClick={
                    data[EModalType.OPEN_REWARD_CASE]?.rank
                      ? openRankCase
                      : openRakebackCase
                  }
                  disabled={state.isLoading || timeLeftRake > 0}
                  className="mt-4 h-10 w-full max-w-[200px] text-sm font-semibold sm:h-11"
                >
                  {state.isLoading
                    ? "OPENING..."
                    : timeLeftRake > 0
                      ? `COOLDOWN: ${Math.floor(timeLeftRake / 3600)}H ${Math.floor(
                          (timeLeftRake % 3600) / 60,
                        )}M`
                      : "OPEN CASE"}
                </Button>
              )}
              {state.spinnerState === "FINISHED" && (
                <Button
                  onClick={() =>
                    toggleModal(EModalType.OPEN_REWARD_CASE, "close")
                  }
                  className="mt-4 h-10 w-full max-w-[200px] text-sm font-semibold sm:h-11"
                >
                  CLOSE
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Right Section with Spinner and Items */}
        <div className="flex flex-1 flex-col overflow-y-auto">
          {state.error && (
            <div className="my-2 text-center text-red-500">{state.error}</div>
          )}
          {state.crate && (
            <div className="z-10 flex w-full items-center justify-center bg-black/20 p-2 sm:p-4">
              <Spinner
                type="normal"
                state={state.spinnerState}
                seat={0}
                winning_item={state.winningItem}
                user={mockUser}
                currentCrate={state.crate}
                currentRound={state.currentRound}
                useRoundElapsedTime={{
                  currentRoundDuration: 10000,
                  currentRoundElapsedTime: 0,
                  timeUntilNextRound: 0,
                }}
                playSound={playSound}
              />
            </div>
          )}
          <span className="block p-3 text-center text-sm text-gray-300 sm:p-4 sm:text-base">
            {timeLeftRake > 0
              ? "One of these will be your next reward. Keep betting and coming back."
              : "You have a chance at unboxing one of the items listed below"}
          </span>
          <div className="grid w-full grid-cols-1 gap-2 p-2 sm:grid-cols-2 sm:p-4 lg:grid-cols-3 xl:grid-cols-4">
            {state.crate?.skins?.map((item: ICaseSkin, index: number) => (
              <ItemCard key={`${item?.id}-${index}`} item={item} />
            ))}
          </div>
        </div>
      </div>
      <Button
        onClick={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
        className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full bg-zinc-900 text-white sm:right-4 sm:top-4"
      >
        &times;
      </Button>
    </Modal>
  );
};

export { OpenRewardCase };
