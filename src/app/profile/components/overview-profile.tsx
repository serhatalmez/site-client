"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";

import CopyableField, { IconSize } from "@/components/copyable-field";
import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { logout } from "@/features/user/domain";
import type { IUser } from "@/features/user/types";
import useClipboard from "@/hooks/useClipboard";
import { useModal } from "@/hooks/useModal";

interface OverviewProfileProps {
  me: IUser;
}

const OverviewProfile: React.FC<OverviewProfileProps> = ({ me }) => {
  const { copy } = useClipboard();

  const { openModal } = useModal(EModalType.XP_BREAKDOWN);

  const logoutMutation = useMutation({
    mutationFn: logout,
    onSuccess: () => {
      useAppStore.setState({ me: null });
    },
  });

  return (
    <div className="box-border flex size-full flex-col items-center gap-4 rounded-md border border-gray-secondary bg-dark-secondary p-4">
      <div className="flex w-full items-center justify-between">
        <div className="flex items-center justify-center gap-3">
          <Image
            width={32}
            height={32}
            src={me.avatar}
            alt="User Avatar"
            className="rounded-md"
          />
          <div className="flex flex-col">
            <span className="font-medium">{me.displayName}</span>
            {/* <div className="flex items-center gap-2">
              <span
                className="cursor-pointer text-xs text-white/50 transition-colors hover:text-gold-main"
                onClick={() => copy(me.steamId)}
              >
                
              </span>
              <Copy className="size-3 cursor-pointer text-foreground hover:text-white" />
            </div> */}
            <CopyableField
              text={`@${me.steamId}`}
              label="Steam ID"
              iconSize={IconSize.SMALL}
            />
          </div>
        </div>
        <Button
          variant="secondary"
          className="flex items-center gap-2 hover:text-red-500"
          onClick={() => logoutMutation.mutate()}
          loading={logoutMutation.isPending}
          size="sm"
        >
          Log Out <Icons.Logout />
        </Button>
      </div>
      <div className="h-px w-full bg-gray-b" />
      <div className="flex w-full items-center gap-8">
        <div className="flex h-12 flex-col justify-between gap-1">
          <div className="text-sm text-white/50">Level</div>
          <div className="flex h-10 items-center">
            <LevelArea
              level={me.currentLevel.Level}
              rank={me.currentLevel.Tier}
              role={me.role}
              useRank={true}
              size={"sm"}
              className="h-5 px-4"
            />
          </div>
        </div>
        <div className="flex h-12 flex-col justify-between gap-1">
          <div className="text-sm text-white/50">Rank</div>
          <div className="flex h-10 items-center">
            <div className="flex items-center gap-1.5">
              <Image
                src={`https://cdn.csgold.bet/assets/v2/ICONS/${me.currentLevel.Tier.toLowerCase()}.webp`}
                alt=""
                width={12}
                height={8}
                className="size-4"
              />
              <span className="text-sm text-white">{me.currentLevel.Tier}</span>
            </div>
          </div>
        </div>
        <div className="ml-2 flex h-12 w-full flex-col gap-1">
          <div className="flex w-full items-center justify-between text-sm text-white/50">
            <div className="flex items-center gap-1">
              <span>Progress</span>
              <span className="text-xs text-white">
                ({me.xp}/{me.nextLevel.XP} xp)
              </span>
            </div>
            <span
              className="cursor-pointer text-xs text-gold-main"
              onClick={openModal}
            >
              XP Breakdown
            </span>
          </div>
          <div className="flex h-10 items-center">
            <div className="h-2 w-full rounded-md bg-white/20">
              <div
                className="h-full rounded-md bg-gold-main transition-all"
                style={{ width: `${me.levelProgress}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewProfile;
