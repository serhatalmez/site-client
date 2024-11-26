"use client";

import React, { useEffect, useState } from "react";
import { Modal } from "@/components/Modal";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { useVaultContext } from "@/contexts/VaultContext/VaultContext";

const Vault = () => {
  const { openedModals, toggleModal } = useModalContext();
  const { balance, vault, depositVault, withdrawVault, lockVault, fetchVault } =
    useVaultContext();
  const [amount, setAmount] = useState("20");
  const [isDeposit, setIsDeposit] = useState(true);
  const [days, setDays] = useState("");
  const [hours, setHours] = useState("");
  const { balanceLocked: vaultBalance, lockUntil } = vault;

  const handleModeToggle = (mode: string) => {
    setIsDeposit(mode === "deposit");
    setAmount("0");
  };

  const handleMaxClick = () => {
    if (isDeposit) {
      setAmount(balance.toString());
    } else {
      setAmount(vaultBalance.toString());
    }
  };

  const handleTransaction = async () => {
    if (!amount || isNaN(Number(amount)) || Number(amount) <= 0) {
      return;
    }

    if (isDeposit) {
      if (Number(amount) > balance) {
        return;
      }
      await depositVault(amount);
    } else {
      if (Number(amount) > Number(vaultBalance)) {
        return;
      }
      await withdrawVault(amount);
    }

    setAmount("0");
  };
  useEffect(() => {
    if (openedModals.VAULT) {
      fetchVault();
    }
  }, [openedModals.VAULT, fetchVault]);

  const handleLock = async () => {
    if (!days && !hours) return;

    const totalHours = Number(days) * 24 + Number(hours);
    if (totalHours <= 0 || totalHours > 720) return; // 720 hours = 30 days

    const lockDate = new Date();
    lockDate.setHours(lockDate.getHours() + totalHours);

    await lockVault(vaultBalance, lockDate.toISOString());
    setDays("");
    setHours("");
  };

  const isLocked = () => {
    if (lockUntil === "1970-01-01T00:00:00.000Z") {
      return false;
    }
    return new Date(lockUntil).getTime() > new Date().getTime();
  };

  return (
    <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 transform">
      <Modal
        className="!h-[315px] !min-h-0 !w-[440px] overflow-hidden rounded-lg border border-gray-main bg-gray-05"
        isOpen={openedModals.VAULT === true}
        onClose={() => toggleModal(EModalType.VAULT, "close")}
        disableXButton
        title={
          <div className="w-full border-b border-gray-main pb-4">
            <div className="flex h-8 w-full items-center justify-between">
              <div className="flex h-4 items-center gap-2 whitespace-nowrap">
                <Icons.Vault className="h-4 w-4 text-gold-main" />
                <span className="text-sm font-normal text-white">
                  Your Vault
                </span>
              </div>

              <div className="ml-28 flex h-8 items-center gap-2 rounded-md border border-gray-main bg-dark-main p-1">
                <Button
                  variant="secondary"
                  className={`h-7 border p-3 text-xs font-normal ${
                    isDeposit
                      ? "border-gold-main bg-gray-05 text-gold-main"
                      : "border-gray-main bg-gray-05 text-gray-t"
                  }`}
                  onClick={() => handleModeToggle("deposit")}
                >
                  <Icons.ArrowUpCircle />
                  <p className="text-white">Deposit</p>
                </Button>
                <Button
                  variant="secondary"
                  className={`h-7 border p-3 text-xs font-normal ${
                    !isDeposit
                      ? "border-gold-main bg-gray-05 text-white"
                      : "border-gray-main bg-gray-05 text-gray-t"
                  }`}
                  onClick={() => handleModeToggle("withdraw")}
                >
                  <Icons.ArrowDownCircle />
                  <p className="text-white">Withdraw</p>
                </Button>
              </div>
            </div>
          </div>
        }
      >
        <div className="flex h-full w-full flex-col px-3 pb-3 pt-4">
          <div className="flex w-full flex-col gap-4">
            <div className="flex w-full flex-col gap-2">
              {isDeposit && (
                <div className="flex h-10 w-full items-center justify-between rounded-md border border-gray-b bg-gray-secondary p-3">
                  <span className="text-xs font-normal text-gray-t">
                    Account balance
                  </span>
                  <div className="flex items-center gap-2">
                    <Icons.Coin className="h-3.5 w-3.5 text-gold-main" />
                    <span className="text-xs font-normal uppercase text-gold-main">
                      {balance.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}

              {!isDeposit && (
                <div className="flex h-10 w-full items-center justify-between rounded-md border border-gray-b bg-gray-secondary p-3">
                  <span className="text-xs font-normal text-gray-t">
                    Vault balance
                  </span>
                  <div className="flex items-center gap-2">
                    <Icons.Coin className="h-3.5 w-3.5 text-gold-main" />
                    <span className="text-xs font-normal uppercase text-gold-main">
                      {vaultBalance.toLocaleString()}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-2">
              <div className="flex h-9 flex-1 items-center rounded-md border border-gray-17 bg-dark-secondary p-3">
                <Icons.Coin className="mr-2 h-5 w-5 text-gold-main" />
                <Input
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="h-7 border-none bg-transparent p-0 text-xs font-normal text-white"
                  placeholder="Type amount"
                  type="number"
                  min="0"
                />
                <Button
                  variant="ghost"
                  className="h-7 border border-gray-17 bg-dark-secondary p-3 text-xs font-normal text-gray-t"
                  onClick={handleMaxClick}
                >
                  Max
                </Button>
              </div>
              <Button
                className="h-9 bg-gold-main p-3 text-xs font-normal text-black shadow-gold hover:bg-gold-main/90"
                onClick={handleTransaction}
                disabled={
                  !amount ||
                  Number(amount) <= 0 ||
                  (isDeposit
                    ? Number(amount) > balance
                    : Number(amount) > Number(vaultBalance)) ||
                  (!isDeposit && isLocked())
                }
              >
                {isDeposit ? "Deposit" : "Withdraw"}
              </Button>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-xs font-normal text-white opacity-50">
                  Lock Vault
                </span>
                <span className="text-xs font-normal text-gray-t">
                  30 Days Max
                </span>
              </div>
              {!isLocked() && (
                <div className="mb-2 flex gap-44">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Days"
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      className="h-8 w-20 border-none bg-dark-secondary p-3 text-xs font-normal text-white"
                      type="number"
                      min="0"
                      max="30"
                    />
                    <Input
                      placeholder="Hours"
                      value={hours}
                      onChange={(e) => setHours(e.target.value)}
                      className="h-8 w-20 border-none bg-dark-secondary p-3 text-xs font-normal text-white"
                      type="number"
                      min="0"
                      max="23"
                    />
                  </div>
                  <Button
                    className="h-8 bg-gold-main p-3 text-xs font-normal text-black shadow-gold hover:bg-gold-main/90"
                    onClick={handleLock}
                    disabled={
                      isLocked() ||
                      (!days && !hours) ||
                      Number(days) * 24 + Number(hours) > 720
                    }
                  >
                    <Icons.Lock /> Lock
                  </Button>
                </div>
              )}
              <p className="mt-6 text-xs font-normal leading-3 text-gray-t">
                Your vault will be locked until the selected time period ends.
                You won't be able to withdraw your funds.
                {isLocked() && (
                  <span className="mt-2 block text-red-500">
                    Locked until: {new Date(lockUntil).toLocaleString()}
                  </span>
                )}
              </p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { Vault };
