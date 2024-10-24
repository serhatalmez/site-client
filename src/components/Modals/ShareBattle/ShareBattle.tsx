"use client";

import "@/components/Modals/ShareBattle/ShareBattle.scss";
import { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { useAppContext } from "@/contexts/AppContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { Button } from "@/components/Button";
import Image from "next/image";
import toast from "react-hot-toast";
import { DropDown } from "@/components/DropDown";
import next from "next";

const ShareBattle = () => {
  const { openedModals, toggleModal, data } = useModalContext();
  const [link, setLink] = useState<string>("");

  useEffect(() => {
    if(data?.SHARE_BATTLE?.battleId) {
      const prefix = process.env.NEXT_PUBLIC_APP_URL + "/battles/";
      setLink(prefix + data?.SHARE_BATTLE?.battleId);
    }
  }, [data]);

  return (
    <Modal
      className="scoped-class-modal-enable-share-battle"
      isOpen={openedModals.SHARE_BATTLE === true}
      onClose={() => toggleModal(EModalType.SHARE_BATTLE, "close")}
      showHeader={false}
    >
      <div className="share-battle-modal-content">
        <div className="share-battle-header">
          <div className="icon-wrapper">
            <span>SHARE BATTLE</span>
          </div>
          <div className="header-buttons">
            <Button
              className="close-mark"
              onClick={() => toggleModal(EModalType.SHARE_BATTLE, "close")}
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
        <div className="share-battle-content">
          <div className="input-group gradient-border">
            <label className="gradient-border">Battle Link</label>
            
            <div className="d-flex w-full">
              <input
                type="text"
                value={link}
              />
              <Button onClick={() => navigator.clipboard.writeText(link)}>
                Copy
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { ShareBattle };
