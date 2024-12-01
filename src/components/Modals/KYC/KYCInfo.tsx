"use client";
import { UserCircle } from "lucide-react";
import React, { useState } from "react";

import { Modal } from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { setKycInfo } from "@/features/profile/domain";
import type { IKYCInfo } from "@/features/user/types";

const KYCInfo = () => {
  const { openedModals, toggleModal } = useModalContext();
  const [formData, setFormData] = useState<IKYCInfo>({
    firstName: "",
    lastName: "",
    email: "",
    dob: "",
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid()) return;
    const result = await setKycInfo(formData);
    if (result) {
      window.location.reload();
    }
  };

  const isValid = () => {
    // Email regex pattern for basic validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return (
      formData.firstName.trim() !== "" &&
      formData.lastName.trim() !== "" &&
      formData.dob !== "" &&
      emailPattern.test(formData.email)
    );
  };

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2">
      <Modal
        className="!min-h-0 !w-[440px] overflow-hidden rounded-lg border border-gray-17 bg-gray-main p-2"
        isOpen={openedModals.KYC_INFO === true}
        onClose={() => toggleModal(EModalType.KYC_INFO, "close")}
        disableXButton
        title={
          <div className="w-full border-b border-gray-main pb-4">
            <div className="flex h-8 w-full items-center gap-2">
              <UserCircle className="size-4 text-gold-main" />
              <span className="text-sm font-normal text-white">
                Your Details
              </span>
            </div>
          </div>
        }
      >
        <form onSubmit={handleSubmit} className="flex size-full flex-col px-3">
          <div className="flex w-full flex-col gap-4">
            <div className="text-xs font-normal text-white">
              Why do we need this information?
            </div>
            <div className="text-xs font-normal text-gray-t">
              We need this information to verify your identity and to ensure
              that you are eligible to use our services.
            </div>
            <div className="flex gap-2">
              {/* First Name Input */}
              <div className="flex h-9 flex-1 items-center rounded-md border border-gray-17 bg-gray-secondary p-3">
                <Input
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="h-7 border-none bg-transparent p-0 text-xs font-normal text-white"
                  placeholder="First Name"
                  required
                />
              </div>

              {/* Last Name Input */}
              <div className="flex h-9 flex-1 items-center rounded-md border border-gray-17 bg-gray-secondary p-3">
                <Input
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="h-7 border-none bg-transparent p-0 text-xs font-normal text-white"
                  placeholder="Last Name"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div className="flex h-9 items-center rounded-md border border-gray-17 bg-gray-secondary p-3">
              <Input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleInputChange}
                className="h-7 border-none bg-transparent p-0 text-xs font-normal text-white"
                placeholder="Email"
                required
                pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
                title="Please enter a valid email address"
              />
            </div>

            {/* Date of Birth Input */}
            <div className="flex h-9 items-center rounded-md border border-gray-17 bg-gray-secondary p-3">
              <Input
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleInputChange}
                className="h-7 border-none bg-transparent p-0 text-xs font-normal text-white"
                required
              />
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="mt-2 h-9 bg-gold-main p-3 text-xs font-normal text-black shadow-gold hover:bg-gold-main/90"
              disabled={!isValid()}
            >
              Register
            </Button>

            {/* Cancel Button */}
            <Button
              type="button"
              variant="secondary"
              onClick={() => toggleModal(EModalType.KYC_INFO, "close")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export { KYCInfo };
