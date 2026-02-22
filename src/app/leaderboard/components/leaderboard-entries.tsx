"use client";

import React from "react";

import DisplayUser from "@/components/display-user";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import type { LeaderboardEntryForTable } from "@/features/leaderboard/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { formatNumberToReadable } from "@/utils/format-number-to-readable";

import PointDisplayer from "./point-displayer";

const LeaderboardEntryComponent = ({
  entry,
}: {
  entry: LeaderboardEntryForTable;
}) => {
  const { isMobile } = useDeviceSize();

  const userProfileModal = useModal(EModalType.OTHER_PROFILE);

  if (isMobile) {
    return (
      <div className="z-10 flex flex-col overflow-hidden rounded-lg bg-dark-1 transition-colors hover:bg-light-5 [&>div]:flex [&>div]:items-center">
        <div className="flex size-full items-center justify-between p-3">
          <DisplayUser
            user={entry.user}
            avatarSize={32}
            avatarRounded="full"
            usernameClassName="font-medium text-base text-light-1"
            onClick={() => {
              if (!entry.user.isAnon && !entry.user.placeholder) {
                userProfileModal.openModal({ userId: entry.user.id });
              }
            }}
            className="gap-3"
            nameRankClassName="gap-3"
          />
          <div className="font-semibold text-light-1">{entry.rank}</div>
        </div>
        <div className="bg-dark-1 flex size-full items-center justify-between p-3">
          <PointDisplayer
            points={entry.totalPoints ?? 0}
            wagered={entry.totalWager ?? 0}
          />
          <div className="flex items-center gap-1.5 text-sm font-semibold text-light-1">
            <span className="font-medium text-light-3">Prize:</span>
            <Coin className="size-3.5" />
            <span>{formatNumberToReadable(entry.prize ?? 0)}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-1 hover:bg-light-5 z-10 grid auto-cols-[1fr] grid-cols-leaderboard rounded-lg p-3 text-sm transition-colors [&>div]:flex [&>div]:items-center">
      <span
        className={cn(
          "w-fit justify-center rounded-full bg-light-5 inline-flex items-center h-full px-2.5 font-semibold text-light-3 text-xs",
          entry.rank === 1 && "bg-green-1 text-dark-5",
          entry.rank === 2 && "text-light-2",
          entry.rank === 3 && "bg-[#5B3A1E] text-[#FF8433]",
          entry.rank > 0 && entry.rank < 10 && "!aspect-square size-6",
        )}
      >
        {entry.rank === -1 ? "N/A" : entry.rank}
      </span>
      <div>
        <DisplayUser
          user={entry.user}
          levelSize="sm"
          avatarRounded="full"
          avatarSize={24}
          onClick={() => {
            if (!entry.user.isAnon && !entry.user.placeholder) {
              userProfileModal.openModal({ userId: entry.user.id });
            }
          }}
          className="gap-3"
          nameRankClassName="gap-3"
        />
      </div>
      <div>
        <PointDisplayer
          points={entry.totalPoints ?? 0}
          wagered={entry.totalWager ?? 0}
        />
      </div>
      {entry.prize !== undefined ? (
        <div className="flex items-center justify-end gap-1.5 text-sm font-semibold text-light-1">
          <>
            <Coin className="size-3.5" />
            <span>{commafy(entry.prize)}</span>
          </>
        </div>
      ) : (
        <div className="flex items-center justify-end gap-1.5 text-sm font-semibold text-light-4">
          <div>No Prize</div>
        </div>
      )}
    </div>
  );
};

const LeaderboardEntriesTable = ({
  entries,
}: {
  entries: LeaderboardEntryForTable[];
}) => {
  return (
    <>
      <div className="z-10 flex w-full flex-col">
        <div className="text-light-4 grid-cols-leaderboard flex-row-reverse justify-between rounded-lg px-3 py-2 text-left text-xs font-semibold max-md:flex md:grid">
          <div className="ml-2 flex items-center justify-start">#</div>

          <div>User</div>
          <div className="max-md:hidden">Points</div>
          <div className="text-right max-md:hidden">Prize</div>
        </div>
        <div className="flex flex-col gap-1">
          {entries.map((entry) => (
            <LeaderboardEntryComponent key={entry.user.id} entry={entry} />
          ))}
        </div>
      </div>
    </>
  );
};

export { LeaderboardEntriesTable };
