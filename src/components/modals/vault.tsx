"use client";

import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import {
  depositVault as depositVaultApi,
  getVault,
  lockVault as lockVaultApi,
  withdrawVault as withdrawVaultApi,
} from "@/features/vault/domain";
import type { VaultType } from "@/features/vault/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import Deposit from "@/icons/deposit.svg";
import Lock from "@/icons/tier_locked.svg";
import Withdraw from "@/icons/withdraw.svg";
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

const Vault = () => {
  const { isOpen, closeModal } = useModal(EModalType.VAULT);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const [vault, setVault] = useState<VaultType>({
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
      if (!response.data) {
        return;
      }

      setVault(response.data);
    },
  });

  const depositVault = useMutation({
    mutationFn: depositVaultApi,
    mutationKey: ["DEPOSIT_VAULT"],
    onSuccess: (response) => {
      if (!response.data) {
        return;
      }
      setVault(response.data);
    },
  });

  const withdrawVault = useMutation({
    mutationFn: withdrawVaultApi,
    mutationKey: ["WITHDRAW_VAULT"],
    onSuccess: (response) => {
      if (!response.data) {
        return;
      }

      setVault(response.data);
    },
  });

  const lockVault = useMutation({
    mutationFn: lockVaultApi,
    mutationKey: ["LOCK_VAULT"],
    onSuccess: (response) => {
      if (!response.data) {
        return;
      }

      setVault(response.data);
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

    lockVault.mutate({ days: Number(days), hours: Number(hours) });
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
    <Modal
      className="absolute flex md:!max-w-[25rem]"
      isOpen={isOpen}
      onClose={closeModal}
      title={<Trans id="vault.gemVault">Gem Vault</Trans>}
      layoutClassName="md:!justify-center"
    >
      <div className="flex size-full flex-col">
        <Tabs
          currentIndex={currentIndex}
          onTabChange={setCurrentIndex}
          buttonClassName="h-8 rounded-lg"
          tabsClassName="rounded-xl"
          variant="gray"
          tabs={[
            {
              name: <Trans id="vault.deposit">Deposit</Trans>,
              icon: Deposit,
              content: (
                <div className="flex w-full flex-col gap-4">
                  <div className="flex w-full items-center justify-between">
                    <div className="flex w-full flex-col gap-3">
                      <Label className="text-light-3 text-xs font-semibold">
                        <Trans id="vault.accountBalance">Account Balance</Trans>
                      </Label>
                      <div className="flex items-center gap-1">
                        <Coin className="size-4" />
                        <span className="font-bold text-white">
                          {commafy(balance ?? 0)}
                        </span>
                      </div>
                    </div>
                    <div className="flex w-full flex-col gap-3 items-end">
                      <Label className="text-light-3 text-xs font-semibold">
                        <Trans id="vault.vaultBalance">Vault Balance</Trans>
                      </Label>
                      <div className="flex items-center gap-1">
                        <Coin className="size-4" />
                        <span className="font-bold text-white">
                          {commafy(Number(vaultBalance) ?? 0)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <Label className="text-light-3 font-semibold text-xs">
                      <Trans id="vault.depositAmount">Deposit Amount</Trans>
                    </Label>

                    <div className="flex flex-row gap-3">
                      <div className="flex !max-h-10 flex-1 items-center rounded-lg bg-dark-2 p-3">
                        <Coin className="size-5 text-primary" />
                        <Input
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          variant="transparent"
                          placeholder={i18n._({
                            id: "vault.input.amount",
                            message: "Type amount",
                          })}
                          type="number"
                          min="0"
                        />
                        <Button
                          variant="ghost"
                          onClick={handleMaxClick}
                          className="pl-0"
                        >
                          Max
                        </Button>
                      </div>

                      <Button
                        className="w-24"
                        onClick={handleTransaction}
                        variant={"green"}
                        disabled={
                          !amount ||
                          Number(amount) <= 0 ||
                          Number(amount) > balance
                        }
                      >
                        <Trans id="vault.deposit">Deposit</Trans>
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-light-3 font-semibold text-xs">
                      <Trans id="vault.lockVault">Lock Vault</Trans>
                    </Label>

                    <div className="mt-2 flex flex-row gap-3">
                      <div className="flex w-full gap-3">
                        <Select onValueChange={(value) => setDays(value)}>
                          <SelectTrigger
                            wrapperClassName="w-full"
                            variant="secondaryNew"
                            className="hover:bg-dark-2"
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
                            wrapperClassName="w-full"
                            variant="secondaryNew"
                            className="hover:bg-dark-2"
                          >
                            <SelectValue placeholder="0" />
                          </SelectTrigger>
                          <SelectContent>
                            {Array.from({ length: 25 }, (_, i) => i).map(
                              (hour) => (
                                <SelectItem key={hour} value={hour.toString()}>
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
                        <Lock /> <Trans id="vault.lock">Lock</Trans>
                      </Button>
                    </div>
                    {isLocked() && (
                      <span className="mt-3 flex w-full items-center gap-3 rounded bg-red-800/20 p-3 text-sm font-semibold text-red-500/80">
                        <Lock className="size-3 text-red-500" />{" "}
                        <Trans id="vault.lockedUntil">Locked until</Trans>{" "}
                        {new Date(lockUntil).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-xs text-light-3 font-medium leading-relaxed">
                      <Trans id="vault.noteDescription">
                        Your vault will be locked until the selected time period
                        ends. You won&apos;t be able to withdraw your funds.
                      </Trans>
                    </p>
                  </div>
                </div>
              ),
            },
            {
              name: <Trans id="vault.withdraw">Withdraw</Trans>,
              icon: Withdraw,
              content: (
                <div className="flex w-full flex-col gap-6 pb-1">
                  <div className="flex w-full flex-col gap-3">
                    <Label className="text-light-3 text-xs font-semibold">
                      <Trans id="vault.vaultBalance">Vault Balance</Trans>
                    </Label>
                    <div className="flex items-center gap-1">
                      <Coin className="size-4" />
                      <span className="font-bold text-white">
                        {commafy(Number(vaultBalance) ?? 0)}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <Label className="text-light-3 text-xs font-semibold">
                      <Trans id="vault.depositAmount">Deposit Amount</Trans>
                    </Label>

                    <div className="flex flex-row gap-3">
                      <div className="flex !max-h-10 flex-1 items-center rounded-lg bg-dark-2 p-3">
                        <Coin className="size-5 text-primary" />
                        <Input
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                          variant="transparent"
                          placeholder={i18n._({
                            id: "vault.input.amount",
                            message: "Type amount",
                          })}
                          type="number"
                          min="0"
                        />
                        <Button
                          variant="ghost"
                          onClick={handleMaxClick}
                          className="pl-0"
                        >
                          Max
                        </Button>
                      </div>

                      <Button
                        onClick={handleTransaction}
                        className="max-h-10"
                        disabled={
                          !amount ||
                          Number(amount) <= 0 ||
                          Number(amount) > Number(vaultBalance) ||
                          isLocked()
                        }
                      >
                        <Trans id="vault.withdraw">Withdraw</Trans>
                      </Button>
                    </div>
                    {isLocked() && (
                      <span className="flex w-full items-center gap-3 rounded bg-red-800/20 p-3 text-sm font-semibold text-red-500/80">
                        <Lock className="size-3 text-red-500" />{" "}
                        <Trans id="vault.lockedUntil">Locked until</Trans>{" "}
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
  );
};

export default Vault;
