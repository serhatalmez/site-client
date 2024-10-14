import React, { useState } from "react";
import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import "@/components/Sidebar/Chat/TipUser/TipUser.scss";
interface TipUserProps {
  userName: string;
  userId: string;
  onTipUser: (amount: number, userId: string) => void;
}

const TipUser: React.FC<TipUserProps> = ({ userName, userId, onTipUser }) => {
  const [tipAmount, setTipAmount] = useState("");
  const { openedModals, toggleModal } = useModalContext();

  const handleSubmit = () => {
    const amount = parseFloat(tipAmount);
    if (!isNaN(amount) && amount > 0) {
      handleTipSubmit(amount);
      setTipAmount("");
      toggleModal(EModalType.TIP_USER, "close");
    } else {
      alert("Please enter a valid tip amount.");
    }
  };
  const handleTipSubmit = (amount: number) => {
    console.log(`Submitting tip of ${amount} to ${userName}`);
    onTipUser(amount, userId);
  };

  return (
    <Modal
      isOpen={openedModals[EModalType.TIP_USER]}
      onClose={() => toggleModal(EModalType.TIP_USER, "close")}
      title={`Tip ${userName}`}
      className="tip-modal"
    >
      <div className="tip-content">
        <div className="tip-form">
          <div className="input-group">
            <label htmlFor="tipAmount">ENTER TIP AMOUNT:</label>
            <input
              type="number"
              id="tipAmount"
              value={tipAmount}
              onChange={(e) => setTipAmount(e.target.value)}
              min="0"
              step="0.01"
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
