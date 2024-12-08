"use client";
import { Checkbox } from "@headlessui/react";
import { CheckIcon } from "@radix-ui/react-icons";
import { UserCircle } from "lucide-react";
import React, { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useProfileContext } from "@/contexts/ProfileContext";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
const Visitor = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const { setAgreedToTerms } = useProfileContext();
  const [agreedToTermsCheck, setAgreedToTermsCheck] = useState(false);
  const [confirmedAge, setConfirmedAge] = useState(false);
  const handleAgreedToTerms = async () => {
    const result = await setAgreedToTerms();
    if (result) {
      toggleModal(EModalType.VISITOR, "close");
    }
  };
  const CheckboxWithLabel = ({
    checked,
    onChange,
    label,
  }: {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label: string;
  }) => (
    <div className="flex items-center gap-2">
      <Checkbox
        checked={checked}
        onChange={onChange}
        className={`group size-6 cursor-pointer rounded-md bg-gray-secondary p-1 ring-1 ring-inset ring-white/15`}
      >
        {checked && <CheckIcon className="size-icon fill-black" />}
      </Checkbox>
      <label className="text-xs font-normal leading-4 text-gray-t">
        {label}
      </label>
    </div>
  );

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="!min-h-0 !w-[440px] overflow-hidden rounded-lg border border-gray-17 bg-gray-main p-2"
        isOpen={openedModals.VISITOR === true}
        onClose={() => toggleModal(EModalType.VISITOR, "open")}
        disableXButton
        title={
          <div className="w-full border-b border-gray-main pb-4">
            <div className="flex h-8 w-full items-center gap-2">
              <UserCircle className="size-4 text-gold-main" />
              <span className="text-sm font-normal text-white">
                Welcome to CSGOLD
              </span>
            </div>
          </div>
        }
      >
        <div className="flex size-full flex-col px-3">
          <div className="pb-4 text-xs font-normal text-gray-t">
            To continue using CSGOLD, take a moment to read and familiarize your
            self with ours Terms of Service and Privacy Policy.
          </div>
          <div className="flex w-full flex-col gap-4">
            <div className="flex flex-col gap-2">
              <CheckboxWithLabel
                checked={agreedToTermsCheck}
                onChange={setAgreedToTermsCheck}
                label="I have read and agree to CSGOLD Terms of Service and Privacy Policy"
              />
              <CheckboxWithLabel
                checked={confirmedAge}
                onChange={setConfirmedAge}
                label="I confirm that I am at least 18 years old"
              />
            </div>
          </div>
        </div>
        <div className="flex w-full justify-center p-4">
          <button
            className={`${
              agreedToTermsCheck && confirmedAge
                ? "bg-gold-main"
                : "bg-gray-secondary"
            } w-full rounded-md py-2 text-sm font-medium text-black`}
            onClick={handleAgreedToTerms}
          >
            Continue
          </button>
        </div>
      </Modal>
    </div>
  );
};

export { Visitor };
