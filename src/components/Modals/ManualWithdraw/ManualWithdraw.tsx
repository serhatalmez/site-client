"use client";

import "@/components/Modals/ManualWithdraw/ManualWithdraw.scss";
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

const ManualWithdraw = () => {
  const { openedModals, toggleModal, data } = useModalContext();

  return (
    <Modal
      className="scoped-class-modal-enable-manual-withdraw"
      isOpen={openedModals.MANUAL_WITHDRAW === true}
      onClose={() => toggleModal(EModalType.MANUAL_WITHDRAW, "close")}
      showHeader={false}
    >
      <div className="manual-withdraw-modal-content">
        <div className="manual-withdraw-header">
          <div className="icon-wrapper">
            <span>{data?.MANUAL_WITHDRAW?.title}</span>
          </div>
        </div>
        <div className="manual-withdraw-content">
          {data?.MANUAL_WITHDRAW?.type === "REQUESTED" && (
            <div>
              <span>
                You may withdraw any amount without limit, however any
                withdrawal above
                <Image
                  src="/assets/img/app/coin.svg"
                  alt="Chips Icon"
                  width={16}
                  height={16}
                  className="chips-icon-manual-withdraw"
                />
                <span className="withdrawal-limit-coins">1640</span>
                will require a member of staff to review your transactions to
                ensure everything is fine.
                <br />
                Please allow up to 20 minutes for the withdraw to be processed.
              </span>
            </div>
          )}
          {data?.MANUAL_WITHDRAW?.type === "CONFIRMED" && (
            <div>
              <span>
                Your request to withdraw
                <Image
                  src="/assets/img/app/coin.svg"
                  alt="Chips Icon"
                  width={16}
                  height={16}
                  className="chips-icon-manual-withdraw"
                />
                <span className="withdrawal-limit-coins">
                  {data?.MANUAL_WITHDRAW?.amount}
                </span>
                has been approved.
                <br />
                You may now withdraw the some of 6,932.13.
              </span>
            </div>
          )}
          {data?.MANUAL_WITHDRAW?.type === "REJECTED" && (
            <div>
              <span>
                Your request to withdraw
                <Image
                  src="/assets/img/app/coin.svg"
                  alt="Chips Icon"
                  width={16}
                  height={16}
                  className="chips-icon-manual-withdraw"
                />
                <span className="withdrawal-limit-coins">
                  {data?.MANUAL_WITHDRAW?.amount}
                </span>
                has been rejected.
                <br />
                You cant fucking launder money in here.
              </span>
            </div>
          )}
        </div>
        <div className="button-wrapper">
          <div className="contact-message">
            Contact us via support@csgold.bet if you require further assistance.
          </div>
          <Button
            className="close-mark"
            type="primary"
            onClick={() => toggleModal(EModalType.MANUAL_WITHDRAW, "close")}
          >
            OK
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export { ManualWithdraw };
