"use client";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { getUserById, toggleBlock } from "@/features/user/domain";
import { tipUser } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import BlockIcon from "@/icons/block.svg";
import Coin from "@/icons/coin.svg";
import Hidden from "@/icons/hidden.svg";
import Stats from "@/icons/stats.svg";
import TipRainIcon from "@/icons/tip-rain.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { Checkbox } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Trans as TransMacro } from "@lingui/react/macro";
import { CheckIcon } from "@radix-ui/react-icons";
import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";
import { CoinDisplayer } from "../coin-displayer";
import { LevelArea } from "../level-area";
import { Tabs } from "../tabs";
import { Input } from "../ui/input";
import UserAvatar from "../user-avatar";
import OtherProfileStat from "./other-profile-stat";

const OtherProfile = () => {
  const otherProfileModal = useModal(EModalType.OTHER_PROFILE);
  const [tipAmount, setTipAmount] = useState<number>(0);
  const [tipCheckboxChecked, setTipCheckboxChecked] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);
  const [isPrivateStats, setIsPrivateStats] = useState(false);
  const [selectedTab, setSelectedTab] = useState<"stats" | "tip">("stats");
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const getProfileQuery = useQuery({
    queryKey: ["GET_PROFILE", otherProfileModal.data?.userId],
    queryFn: () => getUserById(otherProfileModal.data?.userId),
    enabled: !!otherProfileModal.data?.userId,
  });

  const blockUserMutation = useMutation({
    mutationFn: toggleBlock,
    onSuccess: () => {
      setIsBlocked(!isBlocked);

      toast.success(
        isBlocked ? (
          <TransMacro id="profile.modal.unblock_success">
            Successfully unblocked user
          </TransMacro>
        ) : (
          <TransMacro id="profile.modal.block_success">
            Successfully blocked user
          </TransMacro>
        ),
      );
    },
  });

  const tipUserMutation = useMutation({
    mutationFn: tipUser,
    onSuccess: () => {
      setTipAmount(0);
      toast.success(
        <TransMacro id="profile.modal.tip_success">
          Successfully tipped user.
        </TransMacro>,
      );
    },
  });

  useEffect(() => {
    if (getProfileQuery.data && getProfileQuery.data.data) {
      setIsPrivateStats(getProfileQuery.data.data.isPrivate);
      setIsBlocked(getProfileQuery.data.data.isBlocked);
    }
  }, [getProfileQuery.data]);

  const handleTip = () => {
    if (!me) return;
    setTipOpen(!tipOpen);
  };

  if (!getProfileQuery.data) {
    return null;
  }

  const profileData = getProfileQuery.data.data;

  return (
    <Modal
      className="min-w-[574px]"
      isOpen={otherProfileModal.isOpen}
      onClose={() => {
        setTipOpen(false);
        otherProfileModal.closeModal();
      }}
      showHeader={false}
      contentClassName="p-0"
      loading={getProfileQuery.isLoading}
    >
      {getProfileQuery.data && profileData && (
        <div className="flex size-full flex-col">
          <div className="flex items-start justify-between gap-6 border-b border-light-5 p-4">
            <div className="flex items-center gap-2">
              <div className="flex size-10 min-h-10 min-w-10 items-center justify-center">
                <div className="relative flex size-10 items-center justify-center">
                  <div className="relative z-50 flex size-9 items-center justify-center rounded-full border-2 border-green-5">
                    <div className="absolute left-1.5 top-1.5 size-5 rounded-full bg-green-5 blur-md"></div>
                    <UserAvatar
                      size={30}
                      imageSrc={profileData.avatar}
                      alt={profileData.username}
                      className="z-50 rounded-full"
                    />
                  </div>
                </div>
              </div>
              <LevelArea
                level={profileData.currentLevel.level}
                rank={profileData.currentLevel.tier}
              />
              <p className="text-lg font-semibold text-light-1">
                {profileData.username}
              </p>
            </div>
            <div className="flex items-center justify-end gap-3">
              <Button
                variant={isBlocked ? "secondary" : "ghost"}
                className="w-20"
                disabled={!me || blockUserMutation.isPending}
                onClick={() => {
                  blockUserMutation.mutate(profileData.id);
                }}
                size={"sm"}
              >
                <BlockIcon className="size-5!" />
                {isBlocked ? (
                  <TransMacro id="profile.modal.unblock">Unblock</TransMacro>
                ) : (
                  <TransMacro id="profile.modal.block">Block</TransMacro>
                )}
              </Button>
              <Tabs
                tabs={[
                  {
                    name: i18n._({
                      id: "profile.modal.stats_tab",
                      message: "Stats",
                    }),
                    icon: Stats,
                  },
                  {
                    name: i18n._({
                      id: "profile.modal.tip_tab",
                      message: "Tip",
                    }),
                    icon: TipRainIcon,
                  },
                ]}
                buttonClassName="h-8 px-4"
                variant="gray"
                showContent={false}
                currentIndex={selectedTab === "stats" ? 0 : 1}
                onTabChange={(index) => {
                  setSelectedTab(index === 0 ? "stats" : "tip");
                }}
              />
              <Button
                variant={"ghost"}
                size={"sm-icon"}
                className="p-0!"
                onClick={() => {
                  otherProfileModal.closeModal();
                }}
              >
                <XIcon className="size-5! text-light-4" />
              </Button>
            </div>
          </div>
          <div className="flex w-full flex-col gap-4 p-4">
            {selectedTab === "tip" && (
              <>
                <div className="flex w-full items-center justify-center gap-3">
                  <Input
                    type="number"
                    variant={"tertiary"}
                    placeholder={i18n._({ id: "tip.amount", message: "" })}
                    className="h-10 text-sm font-semibold"
                    value={tipAmount || ""}
                    onChange={(e) => setTipAmount(Number(e.target.value))}
                    icon={Coin}
                  />
                </div>
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="tip-amount"
                      className={cn(
                        "size-3 cursor-pointer rounded-sm flex items-center justify-center bg-light-3",
                        tipCheckboxChecked && "bg-green-5",
                      )}
                      checked={tipCheckboxChecked}
                      onChange={setTipCheckboxChecked}
                    >
                      {tipCheckboxChecked && (
                        <CheckIcon className="size-4 text-black" />
                      )}
                    </Checkbox>
                    <div
                      className={cn(
                        "text-sm font-medium text-light-3 cursor-pointer",
                        tipCheckboxChecked && "text-light-1",
                      )}
                      onClick={() => setTipCheckboxChecked(!tipCheckboxChecked)}
                    >
                      <TransMacro id="profile.modal.tip_acknowledgment">
                        I acknowledge the risks and that tips are non-reversable
                      </TransMacro>
                    </div>
                  </div>
                  <Button
                    variant="default"
                    className="h-10 px-3"
                    onClick={() => {
                      tipUserMutation.mutate({
                        amount: tipAmount,
                        userId: profileData.id,
                      });
                    }}
                    disabled={!tipCheckboxChecked || tipUserMutation.isPending}
                  >
                    <TransMacro id="profile.modal.send_tip">
                      Send Tip
                    </TransMacro>
                  </Button>
                </div>
              </>
            )}

            {selectedTab === "stats" && (
              <div className="flex flex-col gap-6">
                <div className="flex w-full justify-between">
                  <div className="flex flex-col gap-2">
                    <div className="text-xs font-medium text-light-4">
                      <TransMacro id="profile.modal.joined">Joined</TransMacro>
                    </div>
                    <div className="text-sm font-semibold text-light-2">
                      {format(new Date(profileData.createdAt), "do MMMM yyyy")}
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <div className="text-xs font-medium text-light-3">
                      <TransMacro id="profile.modal.total_played">
                        Total Played
                      </TransMacro>
                    </div>
                    {}
                    <div className="flex items-center gap-1.5">
                      {isPrivateStats ? (
                        <>
                          <Hidden className="size-5 text-light-2" />
                          <div className="text-lg font-semibold text-light-2">
                            <TransMacro id="profile.modal.hidden">
                              Hidden
                            </TransMacro>
                          </div>
                        </>
                      ) : (
                        <CoinDisplayer
                          amount={profileData.totalWager || 0}
                          size={"lg"}
                        />
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex w-full gap-3">
                  <OtherProfileStat
                    title={
                      <TransMacro id="profile.modal.total_plays">
                        Total Plays
                      </TransMacro>
                    }
                    isHidden={isPrivateStats}
                    value={isPrivateStats ? 0 : profileData.stats?.totalCount}
                  />
                  <OtherProfileStat
                    title={
                      <TransMacro id="profile.modal.wins">Wins</TransMacro>
                    }
                    isHidden={isPrivateStats}
                    value={isPrivateStats ? 0 : profileData.stats?.wonCount}
                  />
                  <OtherProfileStat
                    title={
                      <TransMacro id="profile.modal.losses">Losses</TransMacro>
                    }
                    isHidden={isPrivateStats}
                    value={isPrivateStats ? 0 : profileData.stats?.lossCount}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};

export default OtherProfile;
