"use client";

import { XIcon } from "lucide-react";
import { useEffect, useState } from "react";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { LevelTier } from "@/constants/level";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { fetchUserByUserId } from "@/features/user/domain";
import { EUserRoles } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

import DisplayUser from "../display-user";
import { LevelArea } from "../level-area";
import { Loader } from "../loader";

export interface IProfileUser {
  avatar: string;
  currentLevel: {
    Level: number;
    Tier: LevelTier;
  };
  displayName: string;
  id: string;
  isPrivate: boolean;
  role: string;
  totalBetCount: number;
  totalWager: number;
}

const OtherProfile = () => {
  const otherProfileModal = useModal(EModalType.OTHER_PROFILE);
  const tipModal = useModal(EModalType.TIP_USER);
  const blockModal = useModal(EModalType.BLOCK_USER);
  const muteModal = useModal(EModalType.MUTE_USER);
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState<IProfileUser>();
  const { me } = useAppStore();

  useEffect(() => {
    if (!otherProfileModal.data) return;
    const fetchProfile = async (userId: string) => {
      setIsLoading(true);
      try {
        const response = await fetchUserByUserId(userId);
        setProfile(response.data);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile(otherProfileModal.data.userId);
  }, [otherProfileModal.data]);

  const handleTip = () => {
    otherProfileModal.closeModal();
    tipModal.openModal({ userName: profile?.displayName, userId: profile?.id });
  };

  const handleBlock = () => {
    otherProfileModal.closeModal();
    blockModal.openModal({
      userName: profile?.displayName,
      userId: profile?.id,
    });
  };

  const handleMute = () => {
    otherProfileModal.closeModal();
    muteModal.openModal({
      userName: profile?.displayName,
      userId: profile?.id,
    });
  };

  return (
    <Modal
      className="flex !max-w-md flex-col items-center justify-center rounded-xl border border-gray-secondary bg-dark-secondary"
      isOpen={otherProfileModal.isOpen}
      onClose={otherProfileModal.closeModal}
      showHeader={false}
      title="Other Profile"
    >
      {isLoading && !profile ? (
        <div className="flex size-full h-64 items-center justify-center">
          <div className="absolute right-2 top-2 z-10">
            <Button
              variant="ghost"
              size="sm-icon"
              onClick={otherProfileModal.closeModal}
            >
              <XIcon className="size-6" />
            </Button>
          </div>
          <Loader />
        </div>
      ) : (
        <div className="flex size-full flex-col">
          <div className="absolute right-2 top-2 z-10">
            <Button
              variant="ghost"
              size="sm-icon"
              onClick={otherProfileModal.closeModal}
            >
              <XIcon className="size-6" />
            </Button>
          </div>
          <div className="bg-pos h-32 w-full -scale-x-100 border-b border-gray-b bg-profile-banner bg-cover bg-center opacity-20" />
          <div className="h-px w-full bg-gray-b"></div>
          <div className="relative flex w-full items-end gap-2">
            <div className="absolute top-[-75px] flex w-full justify-between px-4">
              <div className="flex items-center gap-2">
                {profile && (
                  <DisplayUser user={profile} avatarSize={96} noLevel />
                )}
              </div>
              <div className="flex items-center gap-1">
                <LevelArea
                  level={profile?.currentLevel.Level ?? 0}
                  rank={
                    profile?.currentLevel.Tier || ("Gladiator" as LevelTier)
                  }
                  role={"USER"}
                  useRank={true}
                  className="h-8"
                />
                <Button
                  variant={"secondary"}
                  size={"sm-icon"}
                  className="h-8"
                  onClick={handleTip}
                >
                  <Icons.TipRain />
                </Button>
                <Button
                  variant={"secondary"}
                  size={"sm-icon"}
                  className="h-8"
                  onClick={handleBlock}
                >
                  <Icons.Block />
                </Button>
                {me?.role === EUserRoles.ADMINISTRATOR && (
                  <Button
                    variant={"secondary"}
                    size={"sm-icon"}
                    className="h-8"
                    onClick={handleMute}
                  >
                    <Icons.Mute />
                  </Button>
                )}
              </div>
            </div>
          </div>
          <div className="mt-8 flex w-full flex-col gap-5 p-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex h-16 w-full items-center gap-5 rounded-md border border-gray-b bg-gray-secondary px-4">
                <Icons.Battles className="size-8 text-gold-main" />
                <div className="flex flex-col">
                  <span className="text-xs text-white/50">Total Bets</span>
                  <span className="font-semibold text-white">
                    {profile?.totalBetCount ?? 0}
                  </span>
                </div>
              </div>
              <div className="flex h-16 w-full items-center gap-5 rounded-md border border-gray-b bg-gray-secondary px-4">
                <Icons.Wagered className="size-8 text-gold-main" />
                <div className="flex flex-col">
                  <span className="text-xs text-white/50">Total Played</span>
                  <div className="flex items-center gap-1 font-semibold text-white">
                    <Icons.Coin className="size-4" />
                    <span>{commafy(profile?.totalWager ?? 0)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export { OtherProfile };
