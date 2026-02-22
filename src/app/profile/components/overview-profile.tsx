"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";

import CopyableField, { IconSize } from "@/components/copyable-field";
import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import UserAvatar from "@/components/user-avatar";
import { useAppStore } from "@/features/app/store";
import { logout } from "@/features/auth/domain";
import { EModalType } from "@/features/modal/types";
import type { OverviewItemProps } from "@/features/profile/types";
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
    <div className="box-border flex size-full flex-col items-center gap-6 bg-dark-1 p-[1.25rem] rounded-xl">
      <div className="w-full lg:flex justify-between gap-6">
        <div className="col-span-2 flex items-center gap-4 lg:flex lg:items-center lg:gap-4">
          <div className="flex size-16 min-h-16 min-w-16 items-center justify-center">
            <div className="relative flex size-16 items-center justify-center">
              <div className="absolute left-0 top-0 size-16 rounded-full border border-green-5 opacity-10"></div>
              <div className="relative z-50 flex size-14 items-center justify-center rounded-full border-2 border-green-5">
                <div className="absolute left-3.5 top-2.5 size-8 rounded-full bg-green-5 blur-md"></div>
                <UserAvatar
                  imageSrc={me.avatar}
                  alt={me.username}
                  size={48}
                  rounded="full"
                  className="z-50 bg-dark-1 text-light-1"
                />
              </div>
            </div>
          </div>
          <div>
            <span className="text-lg font-semibold text-light-1">
              {me.username}
            </span>
            <div className="col-span-1 flex h-full items-center gap-1">
              <span className="text-xs font-semibold text-light-4">
                <Trans id="profile.overview.level">Level</Trans>
              </span>
              <LevelArea
                level={me.currentLevel.level}
                rank={me.currentLevel.tier}
                role={me.role}
                showLevel
              />
            </div>
          </div>
        </div>

        <div className="max-md:mt-2">
          <Button
            variant="link"
            className="flex items-center gap-2 hover:text-red-2"
            onClick={() => logoutMutation.mutate()}
            loading={logoutMutation.isPending}
            size="sm"
          >
            <Logout />
            <span className="text-sm font-semibold">
              <Trans id="profile.overview.logout">Log Out</Trans>
            </span>
          </Button>
        </div>
      </div>
      <div className="flex w-full items-center gap-2.5">
        <div className="flex items-center gap-2 text-nowrap">
          <InfoFilled
            onClick={openModal}
            className="size-3.5 cursor-pointer text-light-4"
          />

          <span className="font-semibold text-light-1 text-xs">
            {commafyNoDecimal(me.xp)} XP
          </span>
        </div>
        <div className="h-2 w-full rounded-md bg-dark-2">
          <div
            className="h-full rounded-md bg-light-1 transition-all"
            style={{ width: `${me.levelProgress}%` }}
          />
        </div>
        <span className="font-semibold text-light-4 text-xs shrink-0">
          {commafyNoDecimal(me.nextLevel.xp)} XP
        </span>
      </div>
    </div>
  );
};

export default OverviewProfile;
