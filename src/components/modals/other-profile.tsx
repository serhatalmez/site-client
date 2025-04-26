"use client";

import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import { motion } from "framer-motion";
import { XIcon } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import type { LevelTier } from "@/constants/level";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { fetchUserByUserId } from "@/features/user/domain";
import { tipUser } from "@/features/wallet/domain";
import { useModal } from "@/hooks/useModal";
import BlockIcon from "@/icons/block.svg";
import Coin from "@/icons/coin.svg";
import Hidden from "@/icons/hidden.svg";
import TipRainIcon from "@/icons/tip-rain.svg";
import { cn } from "@/lib/utils";

import { LevelArea } from "../level-area";
import { Loader } from "../loader";
import { Input } from "../ui/input";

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
  hiddenNumbers?: boolean;
}

const OtherProfile = () => {
  const otherProfileModal = useModal(EModalType.OTHER_PROFILE);
  const [tipAmount, setTipAmount] = useState<number>(0);
  const [tipCheckboxChecked, setTipCheckboxChecked] = useState(false);
  const blockModal = useModal(EModalType.BLOCK_USER);
  const muteModal = useModal(EModalType.MUTE_USER);
  const [isLoading, setIsLoading] = useState(true);
  const [profile, setProfile] = useState<IProfileUser>();
  const [tipOpen, setTipOpen] = useState(false);
  const { me } = useAppStore();

  const onSubmit = (amount: number) => {
    if (!profile) return;
    const userName = profile.displayName;
    tipUser(amount, profile?.id).then((res) => {
      if (res) {
        if (res.status === 200) {
          toast.success(`Successfully tipped ${userName}`);
        } else {
          toast.error(res.data.message);
        }
      }
    });
  };

  const handleSubmit = () => {
    if (tipAmount > 0) {
      onSubmit(tipAmount);
      setTipAmount(0);
    }
  };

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
    if (!me) return;
    setTipOpen(!tipOpen);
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
      className="flex !max-w-[574px] flex-col items-center justify-center rounded-xl border border-dark-1 bg-dark-2 !p-0"
      isOpen={otherProfileModal.isOpen}
      onClose={otherProfileModal.closeModal}
      showHeader={false}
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
              <div className="flex flex-col items-center justify-between gap-3">
                <div className="text-lg font-semibold text-white">
                  {profile?.displayName}
                </div>
                <div className="flex w-full items-center">
                  <LevelArea
                    level={profile?.currentLevel?.Level || 0}
                    rank={profile?.currentLevel?.Tier}
                    role={profile?.role}
                    useRank
                    size={"sm"}
                  />
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              {profile?.id !== me?.id && (
                <>
                  <Button
                    variant={"ghost"}
                    className="h-8 text-light-3"
                    onClick={handleBlock}
                  >
                    <BlockIcon />
                    Block
                  </Button>
                  <Button
                    variant={tipOpen ? "secondary" : "ghost"}
                    className="h-8 text-light-3"
                    onClick={handleTip}
                  >
                    <TipRainIcon />
                    Tip
                  </Button>
                </>
              )}
              <Button
                variant={"ghost"}
                size={"sm-icon"}
                className="h-8 text-light-3"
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
              <motion.div
                className={"flex w-full flex-col gap-4"}
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                exit={{ y: 20 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
              >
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
                    onClick={handleSubmit}
                    disabled={!tipCheckboxChecked}
                  >
                    <TipRainIcon className="size-4" />
                    Send Tip
                  </Button>
                </div>
              </motion.div>
            )}
            <div className="flex w-full justify-between">
              <div className="flex flex-col gap-2">
                <div className="text-xs font-medium text-light-3">Joined</div>
                <div className="text-sm font-semibold text-light-2">
                  1st Jan 1970
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                <div className="text-xs font-medium text-light-3">
                  Total Played
                </div>
                <div className="flex items-center gap-1">
                  <Coin className="size-4" />
                  <div className="font-bold text-light-1">
                    {profile?.totalWager}
                  </div>
                </div>
              </div>
            </div>
            <div className="flex w-full gap-2">
              <div className="flex w-full justify-between gap-3 rounded bg-dark-1 px-4 py-3">
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium text-light-3">
                    Total Bets
                  </div>
                  {profile?.hiddenNumbers ? (
                    <div className="flex items-center gap-1">
                      <Hidden className="size-5 text-light-2" />
                      <div className="text-lg font-semibold text-light-2">
                        Hidden
                      </div>
                    </div>
                  ) : (
                    <div className="text-lg font-semibold text-light-2">
                      {profile?.totalBetCount}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex w-full justify-between gap-3 rounded bg-dark-1 px-4 py-3">
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium text-light-3">Wins</div>
                  {profile?.hiddenNumbers ? (
                    <div className="flex items-center gap-1">
                      <Hidden className="size-5 text-light-2" />
                      <div className="text-lg font-semibold text-light-2">
                        Hidden
                      </div>
                    </div>
                  ) : (
                    <div className="text-lg font-semibold text-light-2">
                      {profile?.totalBetCount}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex w-full justify-between gap-3 rounded bg-dark-1 px-4 py-3">
                <div className="flex flex-col gap-2">
                  <div className="text-xs font-medium text-light-3">Losses</div>
                  {profile?.hiddenNumbers ? (
                    <div className="flex items-center gap-1">
                      <Hidden className="size-5 text-light-2" />
                      <div className="text-lg font-semibold text-light-2">
                        Hidden
                      </div>
                    </div>
                  ) : (
                    <div className="text-lg font-semibold text-light-2">
                      {profile?.totalBetCount}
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
