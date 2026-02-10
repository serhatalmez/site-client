"use client";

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
import TipRainIcon from "@/icons/tip-rain.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import { LevelArea } from "../level-area";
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
      className="w-[574px]"
      isOpen={otherProfileModal.isOpen}
      onClose={() => {
        setTipOpen(false);
        otherProfileModal.closeModal();
        // redirect("/");
      }}
      showHeader={false}
      loading={getProfileQuery.isLoading}
    >
      {getProfileQuery.data && profileData && (
        <div className="flex size-full flex-col gap-6">
          <div className="flex items-start justify-between gap-2">
            <div className="flex w-full items-center gap-4">
              <div className="flex size-14 items-center justify-center">
                <UserAvatar
                  imageSrc={profileData.avatar}
                  className="bg-dark-2 text-light-1"
                  alt={profileData.username}
                  size={56}
                  rounded="lg"
                />
              </div>
              <div className="flex flex-col justify-between gap-3">
                <div className="text-lg font-semibold text-white">
                  {profileData.username}
                </div>
                <div className="flex w-full items-center">
                  <LevelArea
                    level={profileData.currentLevel?.level || 0}
                    rank={profileData.currentLevel?.tier}
                    role={profileData.role}
                    showLevel
                    size="sm"
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {me && profileData.id !== me?.id && (
                <div className="ml-[-180px] flex  items-center gap-1 pt-9 sm:mx-0 sm:pt-0">
                  <Button
                    variant={isBlocked ? "secondary" : "ghost"}
                    className="w-20"
                    disabled={!me || blockUserMutation.isPending}
                    onClick={() => {
                      blockUserMutation.mutate(profileData.id);
                    }}
                    size={"sm"}
                  >
                    <BlockIcon className="!size-5" />
                    {isBlocked ? (
                      <TransMacro id="profile.modal.unblock">
                        Unblock
                      </TransMacro>
                    ) : (
                      <TransMacro id="profile.modal.block">Block</TransMacro>
                    )}
                  </Button>
                  <Button
                    variant={tipOpen ? "secondary" : "ghost"}
                    onClick={handleTip}
                    className="w-20"
                    size={"sm"}
                  >
                    <TipRainIcon className="!size-5" />
                    <TransMacro id="profile.modal.tip">Tip</TransMacro>
                  </Button>
                </div>
              )}
            </div>
            <Button
              variant={"ghost"}
              size={"sm-icon"}
              className="-ml-16 size-8 sm:ml-0 sm:w-10 sm:pb-0 sm:pl-0"
              onClick={() => {
                otherProfileModal.closeModal();
              }}
            >
              <XIcon />
            </Button>
          </div>
          <div className="flex w-full flex-col gap-6">
            {tipOpen && (
              <>
                <div className="flex w-full items-center justify-center gap-3">
                  <Input
                    type="number"
                    variant={"default"}
                    placeholder={i18n._({ id: "tip.amount", message: "" })}
                    className="h-12"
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
                        "size-3 cursor-pointer rounded flex items-center justify-center bg-light-3",
                        tipCheckboxChecked && "bg-primary",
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
                    className="h-8 px-3"
                    onClick={() => {
                      tipUserMutation.mutate({
                        amount: tipAmount,
                        userId: profileData.id,
                      });
                    }}
                    disabled={!tipCheckboxChecked || tipUserMutation.isPending}
                  >
                    <TipRainIcon className="size-4" />
                    <TransMacro id="profile.modal.send_tip">
                      Send Tip
                    </TransMacro>
                  </Button>
                </div>
              </>
            )}

            <div className="flex w-full justify-between">
              <div className="flex flex-col gap-2">
                <div className="text-xs font-medium text-light-4">
                  <TransMacro id="profile.modal.joined">Joined</TransMacro>
                </div>
                <div className="text-sm font-semibold text-light-3">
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
                    <>
                      <Coin className="size-3.5" />
                      <div className="font-bold  text-light-1">
                        {commafy(profileData.totalWager)}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex w-full gap-2">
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
                title={<TransMacro id="profile.modal.wins">Wins</TransMacro>}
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
        </div>
      )}
    </Modal>
  );
};

export default OtherProfile;
