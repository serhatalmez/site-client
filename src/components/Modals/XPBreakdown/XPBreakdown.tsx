/* eslint-disable react-hooks/rules-of-hooks */
/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/Modal";
import { Button } from "@/components/ui/button";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";

import { XPBreakdownData } from "./constants";

interface IXPBreakdownItem {
  rank: string;
  obtainLevel: number;
  levels: {
    keys: number;
    xp: number;
  }[];
}

const TableHeader = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-gold-main text-base text-black">
    {children}
  </div>
);

const TableCell = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <div
    className={twMerge(
      "flex h-12 w-full items-center justify-center gap-2 rounded-md border border-gray-b bg-gray-secondary py-4 text-white/50",
      className,
    )}
  >
    {children}
  </div>
);

const XPBreakdown = () => {
  const { openedModals, toggleModal } = useModalContext();
  const [data, setData] = React.useState<IXPBreakdownItem[]>([]);

  React.useEffect(() => {
    setData([...XPBreakdownData]);
  }, []);

  return (
    <Modal
      className="flex !w-4/5 !max-w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-gray-secondary bg-gray-main"
      isOpen={openedModals.XP_BREAKDOWN === true}
      onClose={() => toggleModal(EModalType.XP_BREAKDOWN, "close")}
      showHeader={false}
    >
      <div className="flex flex-col">
        <div className="z-10 flex items-center justify-between px-4 pt-2">
          <span className="font-bold capitalize">XP Breakdown</span>
          <div className="flex gap-2 rounded-lg">
            <Button
              variant="secondary"
              size="sm-icon"
              onClick={() => toggleModal(EModalType.XP_BREAKDOWN, "close")}
            >
              <span className="text-white">X</span>
            </Button>
          </div>
        </div>

        <div className="flex size-full flex-col gap-4 px-4 py-6">
          <div className="flex w-full gap-2">
            <TableHeader>Rank</TableHeader>
            <TableHeader>Obtain Level</TableHeader>
            <TableHeader>Level 1 / Max XP</TableHeader>
            <TableHeader>Level 2 / Max XP</TableHeader>
            <TableHeader>Level 3 / Max XP</TableHeader>
            <TableHeader>Level 4 / Max XP</TableHeader>
            <TableHeader>Level 5 / Max XP</TableHeader>
            <TableHeader>Level 6 / Max XP</TableHeader>
            <TableHeader>Level 7 / Max XP</TableHeader>
            <TableHeader>Level 8 / Max XP</TableHeader>
            <TableHeader>Level 9 / Max XP</TableHeader>
          </div>
          {data.map((item, index) => (
            <div className="flex w-full gap-2" key={index}>
              <TableCell className="justify-start">
                <div className="flex items-center gap-2 px-4">
                  <span>
                    <Image
                      src={`/assets/img/levels/${item.rank.toLowerCase()}.png`}
                      alt="Gladiator"
                      width={24}
                      height={24}
                    />
                  </span>
                  <span>{item.rank}</span>
                </div>
              </TableCell>
              <TableCell>{item.obtainLevel}</TableCell>
              {item.levels.map((level, index) => (
                <TableCell key={index}>
                  {level.keys} Keys | {level.xp}XP
                </TableCell>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export { XPBreakdown };
