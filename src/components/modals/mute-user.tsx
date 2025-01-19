import { useEffect, useState } from "react";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { muteUser } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";

import { Input } from "../ui/input";

const MUTE_DURATIONS = {
  HOUR: 60, // 60 minutes
  DAY: 1440, // 24 * 60 minutes
  WEEK: 10080, // 7 * 24 * 60 minutes
  MONTH: 43200, // 30 * 24 * 60 minutes
  YEAR: 525600, // 365 * 24 * 60 minutes
};

const MuteModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.MUTE_USER);
  const { me } = useAppStore();
  const [userName, setUserName] = useState("");
  const [userId, setUserId] = useState("");
  const [description, setDescription] = useState(
    `Muted by ${me?.displayName || "an staff member"}`,
  );
  const handleMute = (duration?: number) => {
    muteUser(userId, description, duration).then((res) => {
      if (res) {
        closeModal();
      }
    });
  };

  useEffect(() => {
    if (data) {
      setUserName(data.userName);
      setUserId(data.userId);
    }
  }, [data]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title="Mute User"
      className="!max-w-[512px]"
    >
      <div className="flex w-full flex-col gap-4 p-4">
        <span className="text-sm text-foreground">
          How long do you want to mute {userName} for?
        </span>
        <div className="flex h-12 items-center rounded-md border border-white/10 p-1">
          <Input
            type="text"
            variant={"transparent"}
            placeholder="Enter description..."
            className="h-12"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="grid w-full grid-cols-6 gap-2 sm:grid-cols-6">
          <Button
            variant="secondary"
            onClick={() => handleMute(MUTE_DURATIONS.HOUR)}
            className="w-full sm:w-auto"
          >
            1 hour
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleMute(MUTE_DURATIONS.DAY)}
            className="w-full sm:w-auto"
          >
            1 day
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleMute(MUTE_DURATIONS.WEEK)}
            className="w-full sm:w-auto"
          >
            1 week
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleMute(MUTE_DURATIONS.MONTH)}
            className="w-full sm:w-auto"
          >
            1 month
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleMute(MUTE_DURATIONS.YEAR)}
            className="w-full sm:w-auto"
          >
            1 year
          </Button>
          <Button
            variant="secondary"
            onClick={() => handleMute()}
            className="w-full sm:w-auto"
          >
            Forever
          </Button>
        </div>

        <Button variant="secondary" onClick={closeModal} className="w-full">
          Cancel
        </Button>
      </div>
    </Modal>
  );
};

MuteModal.displayName = "MuteModal";

export { MuteModal };
