"use client";

import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";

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

  const { me } = useAppStore();

  const getProfileQuery = useQuery({
    queryKey: ["GET_PROFILE", otherProfileModal.data?.userId],
    queryFn: () => fetchUserByUserId(otherProfileModal.data?.userId),
    enabled: !!otherProfileModal.data?.userId,
  });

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
    if (otherProfileModal.isOpen) {
      getProfileQuery.refetch();
    }
  }, [otherProfileModal.isOpen, getProfileQuery]);

  useEffect(() => {
    if (getProfileQuery?.data?.data) {
      setIsBlocked(getProfileQuery?.data.data.isBlocked);
    }
  }, [getProfileQuery?.data?.data]);

  const profile = useMemo(() => {
    return getProfileQuery?.data?.data as IProfileUser;
  }, [getProfileQuery?.data?.data]);

  const handleTip = () => {
    if (!me) return;
    setTipOpen(!tipOpen);
  };

  return (
    <Modal
      className="absolute inset-x-0 top-1/2 mx-auto flex max-h-[200px] min-h-[270px] !max-w-[570px] -translate-y-1/2 flex-col items-center justify-center rounded-xl border border-dark-1 bg-dark-2 !p-0"
      isOpen={otherProfileModal.isOpen}
      onClose={otherProfileModal.closeModal}
      showHeader={false}
      loading={getProfileQuery.isLoading}
    >
      {profile && (
        <div className="flex size-full flex-col gap-6 p-6">
          <div className="flex items-start justify-between gap-2">
            <div className="flex w-full items-center gap-4">
              <div className="flex size-14 items-center justify-center">
                <Image
                  src={profile?.avatar || ""}
                  alt="avatar"
                  width={56}
                  height={56}
                  className="size-14 rounded-lg"
                />
              </div>
              <div className="flex flex-col justify-between gap-3">
                <div className="text-lg font-semibold text-white">
                  {profile?.username}
                </div>
                <div className="flex w-full items-center">
                  <LevelArea
                    level={profile?.currentLevel?.Level || 0}
                    rank={profile?.currentLevel?.Tier}
                    role={profile?.role}
                    useRank
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {me && profile?.id !== me?.id && (
                <>
                  <Button
                    variant={isBlocked ? "secondary" : "ghost"}
                    className="h-8 px-3"
                    disabled={!me || blockUserMutation.isPending}
                    onClick={() => {
                      blockUserMutation.mutate(profile?.id);
                    }}
                    size={"sm"}
                  >
                    <BlockIcon />
                    {isBlocked ? "Unblock" : "Block"}
                  </Button>
                  <Button
                    variant={tipOpen ? "secondary" : "ghost"}
                    onClick={handleTip}
                    size={"sm"}
                  >
                    <TipRainIcon />
                    Tip
                  </Button>
                </>
              )}
              <Button
                variant={"ghost"}
                size={"sm-icon"}
                onClick={() => {
                  otherProfileModal.closeModal();
                }}
              >
                <XIcon />
              </Button>
            </div>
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
                        userId: profile?.id,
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
                <div className="text-xs font-medium text-light-3">Joined</div>
                <div className="text-sm font-semibold text-light-2">
                  {format(new Date(profile?.createdAt), "do MMMM yyyy")}
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-xs font-medium text-light-3">
                  Total Played
                </div>
                {}
                <div className="flex items-center gap-1.5">
                  {profile?.isPrivate ? (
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
                        {commafy(profile?.totalWager)}
                      </div>
                    </>
                  )}
                </div>
              </div>
            </div>
            <div className="flex w-full gap-2">
              <div className="flex w-full justify-between gap-3 rounded bg-dark-1 px-4 py-3">
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium text-light-3">
                    Total Bets
                  </div>
                  {profile?.isPrivate ? (
                    <div className="flex items-center gap-1">
                      <Hidden className="size-5 text-light-2" />
                      <div className="text-lg font-semibold text-light-2">
                        Hidden
                      </div>
                    </div>
                  ) : (
                    <div className="text-lg font-semibold text-light-2">
                      {profile?.stats?.totalCount}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex w-full justify-between gap-3 rounded bg-dark-1 px-4 py-3">
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium text-light-3">Wins</div>
                  {profile?.isPrivate ? (
                    <div className="flex items-center gap-1">
                      <Hidden className="size-5 text-light-2" />
                      <div className="text-lg font-semibold text-light-2">
                        Hidden
                      </div>
                    </div>
                  ) : (
                    <div className="text-lg font-semibold text-light-2">
                      {profile?.stats?.wonCount}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex w-full justify-between gap-3 rounded bg-dark-1 px-4 py-3">
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium text-light-3">Losses</div>
                  {profile?.isPrivate ? (
                    <div className="flex items-center gap-1">
                      <Hidden className="size-5 text-light-2" />
                      <div className="text-lg font-semibold text-light-2">
                        Hidden
                      </div>
                    </div>
                  ) : (
                    <div className="text-lg font-semibold text-light-2">
                      {profile?.stats?.lossCount}
                    </div>
                  )}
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
