"use client";

import "@/components/Modals/InfoBattle/InfoBattle.scss";

import Image from "next/image";

import { Button } from "@/components/Button";
import { Modal } from "@/components/Modal";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";

const InfoBattle = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-enable-info-battle"
      isOpen={openedModals.INFO_BATTLE === true}
      onClose={() => toggleModal(EModalType.INFO_BATTLE, "close")}
      showHeader={false}
    >
      <div className="info-battle-modal-content">
        <div className="info-battle-header">
          <div className="icon-wrapper">
            <span>BATTLE INFO</span>
          </div>
          <div className="header-buttons">
            <Button
              className="close-mark"
              onClick={() => toggleModal(EModalType.INFO_BATTLE, "close")}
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
        <div className="info-battle-content">
          <div className="input-group gradient-border">
            <label className="gradient-border">Battle ID</label>

            <div className="d-flex w-full">
              <input type="text" value={data?.INFO_BATTLE?.battleId} />
              <Button
                onClick={() =>
                  navigator.clipboard.writeText(data?.INFO_BATTLE?.battleId)
                }
              >
                Copy
              </Button>
            </div>
          </div>
          <div className="input-group gradient-border">
            <label className="gradient-border">Created At</label>

            <div className="d-flex w-full">
              <input type="text" value={data?.INFO_BATTLE?.createdAt || ""} />
              <Button
                onClick={() =>
                  navigator.clipboard.writeText(
                    data?.INFO_BATTLE?.createdAt || "",
                  )
                }
              >
                Copy
              </Button>
            </div>
          </div>
          <div className="input-group gradient-border">
            <label className="gradient-border">Server Seed</label>

            <div className="d-flex w-full">
              <input type="text" value={data?.INFO_BATTLE?.serverSeed} />
              <Button
                onClick={() =>
                  navigator.clipboard.writeText(data?.INFO_BATTLE?.serverSeed)
                }
              >
                Copy
              </Button>
            </div>
          </div>
          <div className="input-group gradient-border">
            <label className="gradient-border">Public Seed</label>

            <div className="d-flex w-full">
              <input
                type="text"
                value={
                  data?.INFO_BATTLE?.publicSeed
                    ? data?.INFO_BATTLE?.publicSeed
                    : "Not Started Yet"
                }
              />
              <Button
                onClick={() =>
                  navigator.clipboard.writeText(
                    data?.INFO_BATTLE?.publicSeed || "",
                  )
                }
              >
                Copy
              </Button>
            </div>
          </div>
          <div className="input-group gradient-border">
            <label className="gradient-border">Eos Block ID</label>

            <div className="d-flex w-full">
              <input
                type="text"
                value={String(
                  data?.INFO_BATTLE?.eosBlockId || "Not Started Yet",
                )}
              />
              <Button
                onClick={() => {
                  if (data?.INFO_BATTLE?.eosBlockId === null) return;
                  navigator.clipboard.writeText(
                    String(data?.INFO_BATTLE?.eosBlockId),
                  );
                }}
              >
                Copy
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { InfoBattle };
