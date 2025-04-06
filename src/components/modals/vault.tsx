"use client";

import { useMutation } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Icons } from "@/constants/icons";
import type { Vault as IVault } from "@/contexts/VaultContext/types";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import {
  depositVault as depositVaultApi,
  getVault,
  lockVault as lockVaultApi,
  withdrawVault as withdrawVaultApi,
} from "@/features/vault/domain";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

import { Tabs } from "../tabs";
import { Label } from "../ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../ui/select";

const VaultTabs = [
  { name: "Deposit", icon: <Icons.Deposit /> },
  { name: "Withdraw", icon: <Icons.Withdraw /> },
];

const Vault = () => {
  const { isOpen, closeModal } = useModal(EModalType.VAULT);
  // const { lockVault } = useVaultContext();
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const [vault, setVault] = useState<IVault>({
    balanceLocked: "0",
    lockUntil: "0",
    userId: "",
    vaultId: "",
  });
  const balance = me?.wallet.balance || 0.0;
  const [lock, setLock] = useState(false);
  const [amount, setAmount] = useState("20");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [days, setDays] = useState("");
  const [hours, setHours] = useState("");
  const { balanceLocked: vaultBalance, lockUntil } = vault;
  const isDeposit = currentIndex === 0;

  const fetchVault = useMutation({
    mutationFn: getVault,
    mutationKey: ["GET_VAULT"],
    onSuccess: (response) => {
      setVault(response);
    },
  });

  const depositVault = useMutation({
    mutationFn: depositVaultApi,
    mutationKey: ["DEPOSIT_VAULT"],
    onSuccess: (response) => {
      setVault(response);
    },
  });

  const withdrawVault = useMutation({
    mutationFn: withdrawVaultApi,
    mutationKey: ["WITHDRAW_VAULT"],
    onSuccess: (response) => {
      setVault(response);
    },
  });

  const lockVault = useMutation({
    mutationFn: lockVaultApi,
    mutationKey: ["LOCK_VAULT"],
    onSuccess: (response) => {
      setVault(response);
      setLock(true);
    },
  });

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
      await depositVault.mutate(amount);
    } else {
      if (Number(amount) > Number(vaultBalance)) {
        return;
      }
      await withdrawVault.mutate(amount);
    }

    setAmount("0");
  };

  useEffect(() => {
    if (isOpen) {
      fetchVault.mutate();
    }
  }, [isOpen]);

  const handleLock = async () => {
    if (!days && !hours) return;

    const totalHours = Number(days) * 24 + Number(hours);
    if (totalHours <= 0 || totalHours > 720) return; // 720 hours = 30 days

    const lockDate = new Date();
    lockDate.setHours(lockDate.getHours() + totalHours);

    await lockVault.mutate(lockDate.toISOString());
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
        className="!min-h-0 overflow-hidden md:!w-[25rem]"
        isOpen={isOpen}
        onClose={closeModal}
        // titleIcon={<Icons.Vault />}
        title="My Vault"
        layoutClassName="md:!pt-24 block absolute"
      >
        <div className="flex size-full flex-col">
          <Tabs
            currentIndex={currentIndex}
            onTabChange={setCurrentIndex}
            tabs={[
              {
                name: "Deposit",
                icon: <Icons.Deposit />,
                content: (
                  <div className="flex w-full flex-col gap-6">
                    <div className="flex w-full flex-col gap-3">
                      <div className="flex w-full flex-col gap-1">
                        <Label>Account balance</Label>
                        <div className="flex items-center gap-1">
                          <Icons.Coin className="size-6" />
                          <span className="text-xl font-semibold text-white">
                            {commafy(balance ?? 0)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <Label>Deposit Amount</Label>

                      <div className="flex flex-row gap-3">
                        <div className="flex !max-h-10 flex-1 items-center rounded bg-dark-secondary p-3 shadow-dark-secondary-box">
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

                        <Button
                          className="w-24"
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

                      <div className="mt-2 flex flex-row gap-3">
                        <div className="flex w-full gap-3">
                          <Select onValueChange={(value) => setDays(value)}>
                            <SelectTrigger
                              variant="secondary"
                              wrapperClassName="w-full"
                            >
                              <SelectValue placeholder="0" />
                            </SelectTrigger>
                            <SelectContent>
                              {[0, 1, 7, 14, 21, 30].map((day) => (
                                <SelectItem key={day} value={day.toString()}>
                                  {day} {day === 1 ? "Day" : "Days"}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <Select onValueChange={(value) => setHours(value)}>
                            <SelectTrigger
                              variant="secondary"
                              wrapperClassName="w-full"
                            >
                              <SelectValue placeholder="0" />
                            </SelectTrigger>
                            <SelectContent>
                              {Array.from({ length: 25 }, (_, i) => i).map(
                                (hour) => (
                                  <SelectItem
                                    key={hour}
                                    value={hour.toString()}
                                  >
                                    {hour} {hour === 1 ? "Hour" : "Hours"}
                                  </SelectItem>
                                ),
                              )}
                            </SelectContent>
                          </Select>
                        </div>
                        <Button
                          onClick={handleLock}
                          disabled={
                            isLocked() ||
                            (!days && !hours) ||
                            Number(days) * 24 + Number(hours) > 720
                          }
                          className="h-10 min-w-24"
                        >
                          <Icons.Lock /> Lock
                        </Button>
                      </div>
                      {isLocked() && (
                        <span className="mt-3 flex w-full items-center gap-3 rounded bg-red-800/20 p-3 text-sm font-semibold text-red-500/80">
                          <Icons.Lock className="size-3 text-red-500" /> Locked
                          until {new Date(lockUntil).toLocaleString()}
                        </span>
                      )}
                      <div className="mt-6 flex flex-col gap-1.5">
                        <Label>Note</Label>
                        <p className="text-xs text-foreground">
                          Your vault will be locked until the selected time
                          period ends. You won&apos;t be able to withdraw your
                          funds.
                        </p>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                name: "Withdraw",
                icon: <Icons.Withdraw />,
                content: (
                  <div className="flex w-full flex-col gap-6 pb-1">
                    <div className="flex w-full flex-col gap-3">
                      <div className="flex w-full flex-col gap-1">
                        <Label>Vault balance</Label>
                        <div className="flex items-center gap-1">
                          <Icons.Coin className="size-6" />
                          <span className="text-xl font-semibold text-white">
                            {commafy(Number(vaultBalance) ?? 0)}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <Label>Deposit Amount</Label>

                      <div className="flex flex-row gap-3">
                        <div className="flex !max-h-10 flex-1 items-center rounded bg-dark-secondary p-3 shadow-dark-secondary-box">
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

                        <Button
                          className="w-32"
                          onClick={handleTransaction}
                          disabled={
                            !amount ||
                            Number(amount) <= 0 ||
                            Number(amount) > Number(vaultBalance) ||
                            isLocked()
                          }
                        >
                          Withdraw
                        </Button>
                      </div>
                      {isLocked() && (
                        <span className="flex w-full items-center gap-3 rounded bg-red-800/20 p-3 text-sm font-semibold text-red-500/80">
                          <Icons.Lock className="size-3 text-red-500" /> Locked
                          until {new Date(lockUntil).toLocaleString()}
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
