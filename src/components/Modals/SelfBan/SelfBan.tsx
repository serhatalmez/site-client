"use client";

import "@/components/Modals/SelfBan/SelfBan.scss";

import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/Button";
import { DropDown } from "@/components/DropDown";
import { Modal } from "@/components/Modal";
import { useAppContext } from "@/contexts/AppContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";

const SelfBan = () => {
  const { openedModals, toggleModal } = useModalContext();
  const { selfBan } = useAppContext();
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [duration, setDuration] = useState<number>(0);
  useEffect(() => {
    if (!openedModals.SELFBAN) return;

    const fetchData = async () => {
      setIsLoading(true);

      setTimeout(() => {
        setIsLoading(false);
      }, 1000); // Simulate loading
    };

    fetchData();
  }, [openedModals.SELFBAN]);

  const handleConfirm = async () => {
    if (duration <= 0) return;

    await selfBan(duration);
    toggleModal(EModalType.SELFBAN, "close");
    toast.success(`You have been self-banned for ${duration} days.`);
  };

  return (
    <Modal
      className="scoped-class-modal-enable-selfban"
      isOpen={openedModals.SELFBAN === true}
      onClose={() => toggleModal(EModalType.SELFBAN, "close")}
      showHeader={false}
    >
      <div className="selfban-modal-content">
        <div className="selfban-header">
          <div className="icon-wrapper">
            <span>TAKE A BREAK</span>
          </div>
          <div className="header-buttons">
            <Button
              className="close-mark"
              onClick={() => toggleModal(EModalType.SELFBAN, "close")}
            >
              <Image
                src="/assets/img/modal/cashier/crypto/close-mark.svg"
                alt=""
                width={14}
                height={14}
              />
            </Button>
          </div>
        </div>
        <div className="selfban-content">
          <p className="selfban-description">
            <span>
              You will still have access to all of our other features, including
              the marketplace and bonuses.
            </span>
            <br />
            <br />
            <span>
              If you wish to request permanent ban, please contact support.
            </span>
          </p>
          <div className="selfban-input-wrapper">
            <DropDown
              options={[1, 3, 7, 14, 30]}
              placeholder="Duration"
              onOptionSelected={(option: number) => setDuration(option)}
              showChevron
            >
              {duration}
            </DropDown>
          </div>
          <div className="button-wrapper">
            <Button
              type="primary"
              size="large"
              disabled={isLoading}
              onClick={handleConfirm}
            >
              {isLoading ? "Loading" : "Confirm"}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { SelfBan };
