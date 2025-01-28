"use client";

import React, { useEffect, useState } from "react";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import { useVaultContext } from "@/contexts/VaultContext/VaultContext";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

import { Tabs } from "../tabs";
import { Label } from "../ui/label";

const VaultTabs = [
  { name: "Deposit", icon: <Icons.Deposit /> },
  { name: "Withdraw", icon: <Icons.Withdraw /> },
];

const Vault = () => {
  const { isOpen, closeModal } = useModal(EModalType.VAULT);
  const { balance, vault, depositVault, withdrawVault, lockVault, fetchVault } =
    useVaultContext();
  const [amount, setAmount] = useState("20");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [days, setDays] = useState("");
  const [hours, setHours] = useState("");
  const { balanceLocked: vaultBalance, lockUntil } = vault;

  const isDeposit = currentIndex === 0;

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
    if (isOpen) {
      fetchVault();
    }
  }, [fetchVault, isOpen]);

  const handleLock = async () => {
    if (!days && !hours) return;

    const totalHours = Number(days) * 24 + Number(hours);
    if (totalHours <= 0 || totalHours > 720) return; // 720 hours = 30 days

    const lockDate = new Date();
    lockDate.setHours(lockDate.getHours() + totalHours);

    await lockVault(lockDate.toISOString());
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
    <div className="fixed">
      <Modal
        className="!min-h-0 !w-[400px] overflow-hidden"
        isOpen={isOpen}
        onClose={closeModal}
        titleIcon={<Icons.Vault />}
        title="My Vault"
        fixed
      >
        <div className="mt-4 flex size-full flex-col">
          <Tabs
            currentIndex={currentIndex}
            onTabChange={setCurrentIndex}
            tabs={[
              {
                name: "Deposit",
                icon: <Icons.Deposit />,
                content: (
                  <div className="flex w-full flex-col gap-4">
                    <div className="flex w-full flex-col gap-2">
                      <div className="flex w-full flex-col gap-1">
                        <Label>Account balance</Label>
                        <div className="flex items-center gap-1">
                          <Icons.Coin className="size-5" />
                          <span className="text-white">
                            {commafy(balance ?? 0)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2">
                      <div className="flex !max-h-10 flex-1 items-center rounded bg-dark-secondary p-3 shadow-dark-secondary">
                        <Icons.Coin className="mr-1 size-8 text-gold-main" />
                        <Input
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          variant="transparent"
                          placeholder="Type amount"
                          type="number"
                          min="0"
                        />
                        <Button variant="ghost" onClick={handleMaxClick}>
                          Max
                        </Button>
                      </div>
                      <div className="flex w-full gap-2">
                        <Button
                          variant="secondary"
                          className="w-full"
                          onClick={closeModal}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="w-full"
                          onClick={handleTransaction}
                          disabled={
                            !amount ||
                            Number(amount) <= 0 ||
                            Number(amount) > balance
                          }
                        >
                          Deposit
                        </Button>
                      </div>
                    </div>

                    <div>
                      <Label>Lock Vault</Label>

                      <div className="mt-2 flex flex-col gap-2">
                        <div className="flex gap-2">
                          <Input
                            placeholder="Days"
                            value={days}
                            onChange={(e) => setDays(e.target.value)}
                            variant="secondary"
                            className="w-full"
                            type="number"
                            min="0"
                            max="30"
                          />
                          <Input
                            placeholder="Hours"
                            value={hours}
                            onChange={(e) => setHours(e.target.value)}
                            variant="secondary"
                            className="w-ful"
                            type="number"
                            min="0"
                            max="23"
                          />
                        </div>
                        <Button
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
                      {isLocked() && (
                        <span className="mt-4 flex w-full items-center gap-1 rounded bg-red-800/30 px-2 py-1 text-sm font-semibold text-red-500">
                          <Icons.Lock className="size-3" /> Locked until:{" "}
                          {new Date(lockUntil).toLocaleString()}
                        </span>
                      )}
                      <p className="mt-2 text-sm text-foreground">
                        Your vault will be locked until the selected time period
                        ends. You won&apos;t be able to withdraw your funds.
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                name: "Withdraw",
                icon: <Icons.Withdraw />,
                content: (
                  <div className="flex w-full flex-col gap-4">
                    <div className="flex w-full flex-col gap-1">
                      <Label>Vault balance</Label>
                      <div className="flex items-center gap-1">
                        <Icons.Coin className="size-5" />
                        <span className="text-white">
                          {commafy(Number(vaultBalance) ?? 0)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-col gap-2">
                      <div className="flex !max-h-10 flex-1 items-center rounded bg-dark-secondary p-3 shadow-dark-secondary">
                        <Icons.Coin className="mr-1 size-8 text-gold-main" />
                        <Input
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          variant="transparent"
                          placeholder="Type amount"
                          type="number"
                          min="0"
                        />
                        <Button variant="ghost" onClick={handleMaxClick}>
                          Max
                        </Button>
                      </div>
                      <div className="flex w-full gap-2">
                        <Button
                          variant="secondary"
                          className="w-full"
                          onClick={closeModal}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="w-full"
                          onClick={handleTransaction}
                          disabled={
                            !amount ||
                            Number(amount) <= 0 ||
                            Number(amount) > balance ||
                            isLocked()
                          }
                        >
                          Withdraw
                        </Button>
                      </div>
                      {isLocked() && (
                        <span className="mt-2 flex w-full items-center gap-1 rounded bg-red-800/30 px-2 py-1 text-sm font-semibold text-red-500">
                          <Icons.Lock className="size-3" /> Locked until:{" "}
                          {new Date(lockUntil).toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </div>
      </Modal>
    </div>
  );
};

export { Vault };
