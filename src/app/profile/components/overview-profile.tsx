"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";

import CopyableField, { IconSize } from "@/components/copyable-field";
import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import type { OverviewItemProps } from "@/features/profile/types";
import { logout } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";
import InfoFilled from "@/icons/info_filled.svg";
import Logout from "@/icons/logout.svg";
import { commafyNoDecimal } from "@/utils/commafy";

const OverviewProfile: React.FC<OverviewItemProps> = ({ me }) => {
  const { openModal } = useModal(EModalType.XP_BREAKDOWN);

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      useAppStore.setState({ me: null });
    },
  });

  return (
    <div className="box-border flex size-full flex-col items-center gap-6 rounded-xl bg-dark-2 p-4">
      <div className="grid w-full grid-cols-4 gap-4  lg:flex lg:items-center lg:justify-between lg:gap-6">
        <div className="col-span-2 flex items-center gap-4 lg:flex lg:items-center lg:gap-4">
          <div className="flex size-16 min-h-16 min-w-16 items-center justify-center">
            <div className="relative flex size-16 items-center justify-center">
              <div className="absolute left-0 top-0 size-16 rounded-full border border-yellow-2 opacity-10"></div>
              <div className="relative z-50 flex size-14 items-center justify-center rounded-xl border-2 border-yellow-2">
                <div className="absolute left-3.5 top-2.5 size-8 rounded-full bg-yellow-2 blur-md"></div>
                <Image
                  width={48}
                  height={48}
                  src={me.avatar}
                  alt="User Avatar"
                  className="z-50 rounded-lg"
                />
              </div>
            </div>
          </div>
          <div className="flex h-14 flex-col justify-between lg:flex lg:h-14 lg:flex-col lg:justify-between">
            <span className="text-lg font-semibold text-light-1">
              {me.username}
            </span>
          </div>
        </div>

        <div className="col-span-2 flex items-center justify-end lg:order-last lg:col-span-3">
          <Button
            variant="ghost"
            className="flex items-center gap-2 hover:text-red-500"
            onClick={() => logoutMutation.mutate()}
            loading={logoutMutation.isPending}
            size="sm"
          >
            <Logout />
            <span className="text-sm font-semibold">
              {" "}
              <Trans id="profile.overview.logout">Log Out</Trans>
            </span>
          </Button>
        </div>
        <div className="col-span-1 flex h-14 flex-col justify-between lg:flex lg:h-14 lg:flex-col lg:justify-between">
          <div className="text-xs font-semibold text-light-3">
            <Trans id="profile.overview.level">Level</Trans>
          </div>
          <LevelArea
            level={me.currentLevel.Level}
            rank={me.currentLevel.Tier}
            role={me.role}
            useRank={true}
          />
        </div>
        <div className="col-span-1 flex h-14 flex-col justify-between lg:flex lg:h-14 lg:flex-col lg:justify-between">
          <div className="text-xs font-semibold text-light-3">
            {" "}
            <Trans id="profile.overview.rank">Rank</Trans>
          </div>
          <div className="flex items-center gap-2">
            <Image
              src={`https://cdn.csgold.bet/assets/v2/ICONS/${me.currentLevel.Tier.toLowerCase()}.webp`}
              alt=""
              width={17}
              height={21}
            />
            <span className="text-sm font-semibold text-light-1">
              {me.currentLevel.Tier}
            </span>
          </div>
        </div>
        <div className="col-span-2 flex h-14 flex-col justify-between lg:flex lg:h-14 lg:flex-col lg:justify-between">
          <div className="text-xs font-semibold text-light-3">Steam ID</div>
          <CopyableField
            text={`${me.steamId}`}
            label="Steam ID"
            iconSize={IconSize.SMALL}
          />
        </div>
      </div>
      <div className="flex w-full items-center gap-2.5">
        <div className="flex items-center gap-1 text-nowrap">
          <InfoFilled
            onClick={openModal}
            className="size-5 cursor-pointer text-light-3"
          />
          <div className="flex w-full gap-1 text-sm text-white">
            <span className="font-semibold text-green-2">
              {commafyNoDecimal(me.xp)}
            </span>
            <span className="font-semibold text-light-2">
              / {commafyNoDecimal(me.nextLevel.XP)} XP
            </span>
          </div>
        </div>
        <div className="h-3 w-full rounded-md bg-white/20">
          <div
            className="h-full rounded-md bg-green-2 bg-profile-progress transition-all"
            style={{ width: `${me.levelProgress}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default OverviewProfile;
