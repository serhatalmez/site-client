"use client";

import React, { useEffect, useReducer, useState } from "react";
import Image from "next/image";

import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Button } from "@/components/Button";
import ItemCard from "@/app/battles/components/ItemCard/ItemCard";
import Spinner from "@/app/battles/components/Spinner/Spinner";
import {
  IBattleUser,
  ICase,
  ICaseSkin,
  RankCaseApiResponse,
} from "@/features/battles/types";
import { useRewardContext } from "@/contexts/RewardsContext/RewardsContext";

import "@/components/Modals/OpenRewardCase/OpenRewardCase.scss";

// Constants
const ASSETS = {
  DEFAULT_IMAGE:
    "https://s3.amazonaws.com/cdn.csgold.bet/assets/img/app/chips-large.png",
  RAKEBACK_CASE:
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/rakeback-case.png",
  CASE_IMAGE:
    "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/case-image.png",
  getRankCaseImage: (rank: string) =>
    `https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/img/rewards/${rank.toLowerCase()}-case.png`,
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
    imageUrl: ASSETS.DEFAULT_IMAGE,
    odds: parseFloat((((ticketEnd - ticketStart) / 100000) * 100).toFixed(2)),
    rarity: "rare",
  };
};

const formatCaseData = (caseData: any): ICase => {
  const items = Array.isArray(caseData.items)
    ? caseData.items.map(formatItemData)
    : [];

  return {
    id: Number(caseData.id.toString().split("_")[0]),
    name: "RANK CASE",
    imageUrl: ASSETS.CASE_IMAGE,
    price: Number(caseData.price),
    type: "rankcase",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    items,
    rarity: "rare",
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
const formatRankWinningItem = (
  item: RankCaseApiResponse["items"][0]
): ICaseSkin => {
  return {
    id: item.id,
    name: item.name,
    imageUrl: item.imageUrl,
    price: item.price,
    ticketStart: item.ticketStart,
    ticketEnd: item.ticketEnd,
    // Calculate odds based on ticket range
    odds: parseFloat(
      (((item.ticketEnd - item.ticketStart) / 100000) * 100).toFixed(2)
    ),
    // You might want to determine rarity based on price or other factors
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
  const TWENTY_FOUR_HOURS_IN_SECONDS = 24 * 60 * 60;
  const elapsedSeconds = Math.floor(rakebackTimerMS / 1000);
  const remainingSeconds = Math.max(
    0,
    TWENTY_FOUR_HOURS_IN_SECONDS - elapsedSeconds
  );
  const timeLeftRake = remainingSeconds;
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

      if (data[EModalType.OPEN_REWARD_CASE].rank) {
        const timer = responseData.time;
        setRakeBackTimerMS(timer);
        console.log("TIMER??????????????????", timer);
        dispatch({ type: "SET_CASE", payload: responseData });
      } else {
        // Rake Case Flow - needs formatting
        const timer = responseData.time;
        setRakeBackTimerMS(timer);
        const formattedCase = formatCaseData(responseData.rakeCase);
        dispatch({ type: "SET_CASE", payload: formattedCase });
      }
    } catch (err) {
      console.error("Error setting up case:", err);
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
        response.data.items[0]
      );

      dispatch({
        type: "START_SPIN",
        payload: {
          crate: state.crate,
          winningItem: formattedWinningItem,
        },
      });
    } catch (err) {
      console.error("Error opening case:", err);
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
      const { skin, rakeCase } = response.data.redeemedAmount;

      const formattedCase = formatCaseData(rakeCase);
      const formattedWinningItem = formatItemData(skin);

      dispatch({
        type: "START_SPIN",
        payload: {
          crate: formattedCase,
          winningItem: formattedWinningItem,
        },
      });
    } catch (err) {
      console.error("Error opening case:", err);
      dispatch({
        type: "SET_ERROR",
        payload: "Failed to open case. Please try again.",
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
      className="scoped-class-modal-open-reward-case"
      isOpen={openedModals.OPEN_REWARD_CASE === true}
      onClose={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
      showHeader={false}
    >
      <div className="rewards-container">
        <div className="header">
          <div className="ellipse" />
          <div className="content">
            <h2>
              {data[EModalType.OPEN_REWARD_CASE]?.rank
                ? data[EModalType.OPEN_REWARD_CASE].rank.toUpperCase()
                : "RAKEBACK CASE"}
            </h2>
            <Image
              src={getCaseImage()}
              alt="Rakeback Case"
              width={200}
              height={150}
            />
          </div>
          <div className="gradient-bg" />
        </div>

        {state.error && (
          <div className="error-message text-red-500 my-2 text-center">
            {state.error}
          </div>
        )}

        {state.crate && state.spinnerState === "SPINNING" && (
          <Spinner
            type="normal"
            state={state.spinnerState}
            seat={0}
            winning_item={state.winningItem}
            user={mockUser}
            currentCrate={state.crate}
            currentRound={state.currentRound}
            useRoundElapseTime={10000}
          />
        )}

        {state.hasViewedContents && state.spinnerState === "PREPARING" && (
          <Button
            type="primary"
            onClick={
              data[EModalType.OPEN_REWARD_CASE]?.rank
                ? openRankCase
                : openRakebackCase
            }
            disabled={state.isLoading || timeLeftRake > 0}
          >
            {state.isLoading
              ? "OPENING..."
              : timeLeftRake > 0
                ? `COOLDOWN: ${Math.floor(timeLeftRake / 3600)}H ${Math.floor(
                    (timeLeftRake % 3600) / 60
                  )}M`
                : "OPEN CASE"}
          </Button>
        )}

        {state.spinnerState === "FINISHED" && (
          <Button
            type="primary"
            onClick={() => toggleModal(EModalType.OPEN_REWARD_CASE, "close")}
          >
            CLOSE
          </Button>
        )}

        {timeLeftRake > 0 ? (
          <span className="drops-info">
            One of this will be your next reward. Keep betting and coming back
            to see it increase.
          </span>
        ) : (
          <span className="drops-info">
            You have a chance at unboxing one of the items listed below
          </span>
        )}

        <div className="drops-holder">
          {state.crate?.items.map((item, index) => (
            <ItemCard key={`${item.id}-${index}`} item={item} />
          ))}
        </div>
      </div>
    </Modal>
  );
};

export { OpenRewardCase };
