"use client";

import React, { useState } from "react";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import "@/components/Sidebar/Chat/TipUser/TipUser.scss";
import { useChatContext } from "@/contexts/ChatContext/ChatContext";

const TipUser = () => {
  const [tipAmount, setTipAmount] = useState(0);
  const { openedModals, toggleModal, data } = useModalContext();
  const { onTipUser } = useChatContext();
  const [tipAmountText, setTipAmountText] = useState("");

  const user = data.TIP_USER?.user;

  if (!user) {
    return null;
  }

  const handleSubmit = () => {
    if (tipAmount > 0) {
      onTipUser(tipAmount, user.id);
      setTipAmount(0);
      toggleModal(EModalType.TIP_USER, "close");
    } else {
      alert("Please enter a valid tip amount.");
    }
  };

  return (
    <Modal
      isOpen={openedModals[EModalType.TIP_USER]}
      onClose={() => toggleModal(EModalType.TIP_USER, "close")}
      title={`Tip ${user.displayName}`}
      className="tip-modal"
    >
      <div className="tip-content">
        <div className="tip-form">
          <div className="input-group">
            <label htmlFor="tipAmount">ENTER TIP AMOUNT:</label>
            <input
              type="text"
              id="tipAmount"
              value={tipAmountText}
              onChange={(e) => {
                const amount = e.target.value;

                if (!amount || amount.match(/^[1-9]\d*(\.\d{0,2})?$/)) {
                  setTipAmountText(amount);
                }
              }}
              onBlur={() => {
                const parsedAmount = parseFloat(tipAmountText);
                setTipAmount(isNaN(parsedAmount) ? 0 : parsedAmount);
              }}
            />
          </div>
          <div className="tip-info">
            <p>
              Please note, tips are{" "}
              <span className="tip-info-span"> non-refundable</span> and{" "}
              <span className="tip-info-span"> non-reversible</span>. Are you
              sure you want to proceed ?
            </p>
          </div>
          <div className="buttons">
            <Button type="primary" onClick={handleSubmit}>
              CONFIRM{" "}
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { TipUser };
