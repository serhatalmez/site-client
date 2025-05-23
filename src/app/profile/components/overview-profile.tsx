"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";

import CopyableField, { IconSize } from "@/components/copyable-field";
import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { logout } from "@/features/user/domain";
import type { IUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import InfoFilled from "@/icons/info_filled.svg";
import Logout from "@/icons/logout.svg";
import { commafyNoDecimal } from "@/utils/commafy";
interface OverviewProfileProps {
  me: IUser;
}

const OverviewProfile: React.FC<OverviewProfileProps> = ({ me }) => {
  const { openModal } = useModal(EModalType.XP_BREAKDOWN);
  const { isMobile } = useDeviceSize();

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      useAppStore.setState({ me: null });
    },
  });

  return (
    <div className="box-border flex size-full flex-col items-center gap-6 py-4">
      {!isMobile ? (
        <div className="flex w-full items-center justify-between">
          <div className="flex w-full items-center gap-6">
            <div className="flex items-center gap-4">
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
              <div className="flex h-14 flex-col justify-between">
                <span className="text-lg font-semibold text-light-1">
                  {me.username}
                </span>
                <span className="text-xs font-semibold text-light-2">
                  Joined April 17, 2025
                </span>
              </div>
            </div>
            <div className="flex h-14 flex-col justify-between">
              <div className="text-xs font-semibold text-light-3">Level</div>
              <LevelArea
                level={me.currentLevel.Level}
                rank={me.currentLevel.Tier}
                role={me.role}
                useRank={true}
              />
            </div>
            <div className="flex h-14 flex-col justify-between">
              <div className="text-xs font-semibold text-light-3">Rank</div>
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
            <div className="flex h-14 flex-col justify-between">
              <div className="text-xs font-semibold text-light-3">Steam ID</div>
              <CopyableField
                text={`${me.steamId}`}
                label="Steam ID"
                iconSize={IconSize.SMALL}
              />
            </div>
          </div>
          <Button
            variant="ghost"
            className="flex items-center gap-2 hover:text-red-500"
            onClick={() => logoutMutation.mutate()}
            loading={logoutMutation.isPending}
            size="sm"
          >
            <Logout />
            <span className="text-sm font-semibold">Log Out</span>
          </Button>
        </div>
      ) : (
        <>
          <div className="flex w-full flex-col gap-6">
            <div className="flex w-full items-center justify-between">
              <div className="flex w-full items-center gap-6">
                <div className="flex items-center gap-4">
                  <div className="flex size-16 min-h-16 min-w-16 items-center justify-center">
                    <div className="relative flex size-16 items-center justify-center">
                      <div className="absolute left-0 top-0 size-16 rounded-full border border-yellow-2 opacity-10"></div>
                      <div className="relative z-50 flex size-14 items-center justify-center rounded-xl border-2 border-yellow-2">
                        <div className="absolute left-1.5 top-0.5 size-8 rounded-full bg-yellow-2 blur-md"></div>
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
                  <div className="flex h-14 flex-col justify-between">
                    <span className="text-lg font-semibold text-light-1">
                      {me.username}
                    </span>
                    <span className="text-xs font-semibold text-light-2">
                      Joined April 17, 2025
                    </span>
                  </div>
                </div>
              </div>
              <Button
                variant="secondary"
                className="!h-full"
                onClick={() => logoutMutation.mutate()}
                loading={logoutMutation.isPending}
                size="sm"
              >
                <Logout />
              </Button>
            </div>
            <div className="flex w-full items-center justify-between">
              <div className="flex h-14 flex-col justify-between">
                <div className="text-xs font-semibold text-light-3">Level</div>
                <LevelArea
                  level={me.currentLevel.Level}
                  rank={me.currentLevel.Tier}
                  role={me.role}
                  useRank={true}
                />
              </div>
              <div className="flex h-14 flex-col justify-between">
                <div className="text-xs font-semibold text-light-3">Rank</div>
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
              <div className="flex h-14 flex-col justify-between">
                <div className="text-xs font-semibold text-light-3">
                  Steam ID
                </div>
                <CopyableField
                  text={`${me.steamId}`}
                  label="Steam ID"
                  iconSize={IconSize.SMALL}
                />
              </div>
            </div>
          </div>
        </>
      )}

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
