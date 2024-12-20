import { useEffect, useState } from "react";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { EModalType } from "@/features/modal/types";
import { blockUser } from "@/features/user/domain";
import { useModal } from "@/hooks/useModal";

const BlockModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.BLOCK_USER);
  const [userName, setUserName] = useState<string>("");
  const [userId, setUserId] = useState<string>("");
  const onSubmit = () => {
    blockUser(userId).then((res) => {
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
      title={`Block User`}
      className="!max-w-[512px]"
    >
      <div className="flex w-full flex-col gap-4 p-4">
        <span className="text-sm text-foreground">
          Are you sure you want to block {userName}?
        </span>
        <div className="flex gap-4">
          <Button onClick={onSubmit} className="w-full">
            Yes
          </Button>
          <Button variant="secondary" onClick={closeModal} className="w-full">
            No
          </Button>
        </div>
      </div>
    </Modal>
  );
};

BlockModal.displayName = "BlockModalModal";

export { BlockModal };
