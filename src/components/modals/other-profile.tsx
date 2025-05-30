"use client";

import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { XIcon } from "lucide-react";
import Image from "next/image";
import { redirect } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import type { LevelTier } from "@/constants/level";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { fetchUserByUserId, toggleBlock } from "@/features/user/domain";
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
import OtherProfileStat from "./other-profile-stat";

export interface IProfileUser {
  avatar: string;
  username: string;
  currentLevel: {
    Level: number;
    Tier: LevelTier;
  };
  id: string;
  isPrivate: boolean;
  isBlocked: boolean;
  role: string;
  stats: {
    totalCount: number;
    wonCount: number;
    lossCount: number;
  };
  totalWager?: number;
  createdAt: string;
}

const OtherProfile = () => {
  const otherProfileModal = useModal(EModalType.OTHER_PROFILE);
  const [tipAmount, setTipAmount] = useState<number>(0);
  const [tipCheckboxChecked, setTipCheckboxChecked] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [isBlocked, setIsBlocked] = useState(false);

  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const getProfileQuery = useQuery({
    queryKey: ["GET_PROFILE", otherProfileModal.data?.userId],
    queryFn: () => fetchUserByUserId(otherProfileModal.data?.userId),
    enabled: !!otherProfileModal.data?.userId,
  });

  // useEffect(() => {
  //   if (otherProfileModal.data?.userId) {
  //     console.log("Fetching user data...");
  //   }
  // },[otherProfileModal.data?.userId]
  // )

  const blockUserMutation = useMutation({
    mutationFn: toggleBlock,
    onSuccess: () => {
      setIsBlocked(!isBlocked);

      toast.success(
        isBlocked ? "Successfully unblocked user" : "Successfully blocked user",
      );
    },
  });

  const tipUserMutation = useMutation({
    mutationFn: tipUser,
    onSuccess: () => {
      setTipAmount(0);
      toast.success("Successfully tipped user.");
    },
  });

  useEffect(() => {
    if (getProfileQuery.data) {
      setIsBlocked(getProfileQuery.data.isBlocked);
    }
  }, [getProfileQuery.data]);

  const handleTip = () => {
    if (!me) return;
    setTipOpen(!tipOpen);
  };

  if (!getProfileQuery.data) {
    return null;
  }

  return (
    <Modal
      className="w-[574px] bg-dark-2"
      isOpen={otherProfileModal.isOpen}
      onClose={() => {
        setTipOpen(false);
        otherProfileModal.closeModal();
        redirect("/");
      }}
      showHeader={false}
      loading={getProfileQuery.isLoading}
    >
      {getProfileQuery.data && (
        <div className="flex size-full flex-col gap-6">
          <div className="flex items-start justify-between gap-2">
            <div className="flex w-full items-center gap-4">
              <div className="flex size-14 items-center justify-center">
                <Image
                  src={getProfileQuery.data.data.avatar || ""}
                  alt="avatar"
                  width={56}
                  height={56}
                  className="size-14 rounded-lg"
                />
              </div>
              <div className="flex flex-col justify-between gap-3">
                <div className="text-lg font-semibold text-white">
                  {getProfileQuery.data.data.username}
                </div>
                <div className="flex w-full items-center">
                  <LevelArea
                    level={getProfileQuery.data.data.currentLevel?.Level || 0}
                    rank={getProfileQuery.data.data.currentLevel?.Tier}
                    role={getProfileQuery.data.data.role}
                    useRank
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {me && getProfileQuery.data.data.id !== me?.id && (
                <div className="-ml-[180px] flex  items-center gap-1 pt-9 sm:mx-0 sm:pt-0">
                  <Button
                    variant={isBlocked ? "secondary" : "ghost"}
                    className="w-20"
                    disabled={!me || blockUserMutation.isPending}
                    onClick={() => {
                      blockUserMutation.mutate(getProfileQuery.data.data.id);
                    }}
                    size={"sm"}
                  >
                    <BlockIcon className="!size-5" />
                    {isBlocked ? "Unblock" : "Block"}
                  </Button>
                  <Button
                    variant={tipOpen ? "secondary" : "ghost"}
                    onClick={handleTip}
                    className="w-20"
                    size={"sm"}
                  >
                    <TipRainIcon className="!size-5" />
                    {"Tip"}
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
                    placeholder="Tip amount"
                    className="h-12"
                    value={tipAmount || ""}
                    onChange={(e) => setTipAmount(Number(e.target.value))}
                    icon={<Coin className="size-4" />}
                  />
                </div>
                <div className="flex w-full items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Checkbox
                      id="tip-amount"
                      className={cn(
                        "size-3 cursor-pointer rounded flex items-center justify-center bg-light-3",
                        tipCheckboxChecked && "bg-yellow-2",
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
                      I acknowledge the risks and that tips are non-reversable
                    </div>
                  </div>
                  <Button
                    variant="default"
                    className="h-8 px-3"
                    onClick={() => {
                      tipUserMutation.mutate({
                        amount: tipAmount,
                        userId: getProfileQuery.data.data.id,
                      });
                    }}
                    disabled={!tipCheckboxChecked || tipUserMutation.isPending}
                  >
                    <TipRainIcon className="size-4" />
                    Send Tip
                  </Button>
                </div>
              </>
            )}

            <div className="flex w-full justify-between">
              <div className="flex flex-col gap-2">
                <div className="text-xs font-medium text-light-4">Joined</div>
                <div className="text-sm font-semibold text-light-3">
                  {format(
                    new Date(getProfileQuery.data.data.createdAt),
                    "do MMMM yyyy",
                  )}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-xs font-medium text-light-3">
                  Total Played
                </div>
                {}
                <div className="flex items-center gap-1.5">
                  {getProfileQuery.data.data.isPrivate ? (
                    <>
                      <Hidden className="size-5 text-light-2" />
                      <div className="text-lg font-semibold text-light-2">
                        Hidden
                      </div>
                    </>
                  ) : (
                    <>
                      <Coin className="size-3.5" />
                      <div className="font-bold  text-light-1">
                        {commafy(getProfileQuery.data.data.totalWager)}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex w-full gap-2">
              <OtherProfileStat
                title="Total Plays"
                isHidden={getProfileQuery.data.data.isPrivate}
                value={getProfileQuery.data.data.stats.totalCount}
              />
              <OtherProfileStat
                title="Wins"
                isHidden={getProfileQuery.data.data.isPrivate}
                value={getProfileQuery.data.data.stats.wonCount}
              />
              <OtherProfileStat
                title="Losses"
                isHidden={getProfileQuery.data.data.isPrivate}
                value={getProfileQuery.data.data.stats.lossCount}
              />
            </div>
          </div>
        </div>
      )}
    </Modal>
  );
};

export { OtherProfile };
