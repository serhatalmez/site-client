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
import { CoinDisplayer } from "../coin-displayer";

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
      setAmount("0");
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
      setAmount("0");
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
      depositVault.mutate(amount);
    } else {
      if (Number(amount) > Number(vaultBalance)) {
        return;
      }
      withdrawVault.mutate(amount);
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
      className="md:w-100!"
      isOpen={isOpen}
      onClose={closeModal}
      title={<Trans id="vault.gemVault">Gem Vault</Trans>}
      fixed
    >
      <div className="flex size-full flex-col">
        <Tabs
          currentIndex={currentIndex}
          onTabChange={setCurrentIndex}
          buttonClassName="h-8 rounded-lg"
          tabsClassName="rounded-xl"
          variant="gray"
          additionalContent={
            <div className="mb-2 flex w-full items-center justify-between">
              <div className="flex w-full flex-col gap-3">
                <Label className="text-xs font-semibold text-light-4">
                  <Trans id="vault.accountBalance">Account Balance</Trans>
                </Label>
                <CoinDisplayer amount={Number(balance)} size={"lg"} />
              </div>
              <div className="flex w-full flex-col items-end gap-3">
                <Label className="text-xs font-semibold text-light-4">
                  <Trans id="vault.vaultBalance">Vault Balance</Trans>
                </Label>
                <CoinDisplayer amount={Number(vaultBalance)} size={"lg"} />
              </div>
            </div>
          }
          tabs={[
            {
              name: <Trans id="vault.deposit">Deposit</Trans>,
              icon: Deposit,
              content: (
                <div className="flex w-full flex-col gap-4">
                  <div className="flex flex-col gap-3">
                    <Label className="text-xs font-semibold text-light-4">
                      <Trans id="vault.depositAmount">Deposit Amount</Trans>
                    </Label>

                    <div className="flex flex-row gap-2">
                      <Input
                        value={amount}
                        icon={Coin}
                        inputSize={"lg"}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder={i18n._({
                          id: "vault.input.amount",
                          message: "Type amount",
                        })}
                        variant={"tertiary"}
                        type="number"
                        min="0"
                        right={
                          <Button
                            variant="ghost"
                            onClick={handleMaxClick}
                            className="pr-1"
                          >
                            Max
                          </Button>
                        }
                      />

                      <Button
                        className="h-10 min-w-24"
                        onClick={handleTransaction}
                        variant={"green"}
                        disabled={
                          !amount ||
                          Number(amount) <= 0 ||
                          Number(amount) > balance ||
                          depositVault.isPending
                        }
                      >
                        <Trans id="vault.deposit">Deposit</Trans>
                      </Button>
                    </div>
                  </div>

                  <div>
                    <Label className="text-xs font-semibold text-light-4">
                      <Trans id="vault.lockVault">Lock Vault</Trans>
                    </Label>

                    <div className="mt-2 flex flex-row gap-2">
                      <div className="flex w-full gap-1">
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
                          Number(days) * 24 + Number(hours) > 720 ||
                          lockVault.isPending
                        }
                        className="h-10 min-w-24"
                      >
                        <Lock /> <Trans id="vault.lock">Lock</Trans>
                      </Button>
                    </div>
                    {isLocked() && (
                      <span className="mt-3 flex w-full items-center gap-3 rounded-sm bg-red-800/20 p-3 text-sm font-semibold text-red-500/80">
                        <Lock className="size-3 text-red-500" />{" "}
                        <Trans id="vault.lockedUntil">Locked until</Trans>{" "}
                        {new Date(lockUntil).toLocaleString()}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <p className="text-xs font-medium leading-relaxed text-light-4">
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
                <div className="flex w-full flex-col gap-4">
                  <div className="flex flex-col gap-3">
                    <Label className="text-xs font-semibold text-light-4">
                      <Trans id="vault.withdrawAmount">Withdraw Amount</Trans>
                    </Label>

                    <div className="flex flex-row gap-2">
                      <Input
                        value={amount}
                        inputSize={"lg"}
                        variant={"tertiary"}
                        icon={Coin}
                        onChange={(e) => setAmount(e.target.value)}
                        right={
                          <Button
                            variant="ghost"
                            onClick={handleMaxClick}
                            className="pr-1"
                          >
                            Max
                          </Button>
                        }
                        placeholder={i18n._({
                          id: "vault.input.amount",
                          message: "Type amount",
                        })}
                        type="number"
                        min="0"
                      />

                      <Button
                        onClick={handleTransaction}
                        disabled={
                          !amount ||
                          Number(amount) <= 0 ||
                          Number(amount) > Number(vaultBalance) ||
                          isLocked()
                        }
                        className="h-10 min-w-24"
                      >
                        <Trans id="vault.withdraw">Withdraw</Trans>
                      </Button>
                    </div>
                    {isLocked() && (
                      <span className="flex w-full items-center gap-3 rounded-sm bg-red-800/20 p-3 text-sm font-semibold text-red-500/80">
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
