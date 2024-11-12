"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import React, { useState } from "react";

import Spinner from "@/app/battles/components/Spinner/Spinner";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useBattleContext } from "@/contexts/BattleContext";
import type { ICaseSkin } from "@/features/battles/types";
import type { APIResponse } from "@/types/api";
import { commafy } from "@/utils/commafy";
import { getPriceColor } from "@/utils/priceToColor";

const CaseDetailPage = () => {
  const router = useRouter();
  const params = useParams();
  const { allCases, getCases, openSoloCase } = useBattleContext();
  const [selectedNumber, setSelectedNumber] = useState(1);
  const [winningItem, setWinningItem] = useState<APIResponse<
    ICaseSkin[]
  > | null>(null);
  const [spinnerState, setSpinnerState] = useState<
    "PREPARING" | "SPINNING" | "COMPLETED"
  >("PREPARING");

  const caseName = decodeURIComponent(params.casesname as string).replace(
    /-/g,
    " ",
  );
  const handleOpenCase = async () => {
    if (caseData?.id) {
      const res = await openSoloCase(caseData.id, selectedNumber);
      setWinningItem(res);
      setSpinnerState("SPINNING");
    }
  };
  const caseData = allCases.find(
    (c) => c.name.toLowerCase() === caseName.toLowerCase(),
  );

  if (!caseData) {
    getCases();
    return <div className="w-full p-8">Loading case data...</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="w-full px-4 md:px-6 lg:px-8"
    >
      {/* Header section */}
      <div className="relative mt-4 md:mt-7">
        <div className="flex flex-col">
          <button
            onClick={() => router.back()}
            className="flex items-center text-white transition hover:text-gold-main"
          >
            <Icons.ArrowDown className="mr-2 size-4 md:size-5" />
            Back to Cases
          </button>
          <div className="h-4 md:h-7" />
          <div className="relative">
            <div className="absolute left-1/2 w-full -translate-x-1/2 border-t border-gray-secondary md:w-4/5 lg:w-[1251px]" />
          </div>
          <div className="h-4 md:h-6" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex flex-col gap-4">
        {/* Case and Spinners Container - Now wrapped in a single container */}
        <div className="flex h-fit w-full flex-col gap-4 lg:flex-row">
          {/* Left Container - Fixed height to match spinners */}
          <div className="flex h-[384px] w-full rounded-lg bg-dark-secondary lg:w-72">
            <div className="flex size-full flex-col p-4">
              <div className="relative h-36 w-full transition-transform duration-300 hover:rotate-1 hover:scale-105">
                <Image
                  src={caseData.imageUrl}
                  alt={caseData.name}
                  fill
                  className="object-contain"
                />
              </div>

              <div className="mb-2 text-center text-white">{caseData.name}</div>

              <div className="mb-2 flex items-center justify-center text-gold-main">
                <Icons.Coin className="mr-2 size-4 md:size-5" />
                <span className="text-base md:text-lg">
                  {commafy(caseData.price)}
                </span>
              </div>

              <div className="mb-3 flex justify-center gap-2">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    onClick={() => setSelectedNumber(num)}
                    className={`size-6 rounded-md border border-zinc-900 shadow-sm md:size-8 ${
                      selectedNumber === num
                        ? "bg-gray-primary text-white"
                        : "bg-gray-secondary text-white hover:bg-gray-17"
                    }`}
                  >
                    {num}
                  </button>
                ))}
              </div>

              <div className="mt-auto space-y-2">
                <Button
                  variant="default"
                  size="md"
                  className="w-full"
                  onClick={() => {
                    handleOpenCase();
                  }}
                >
                  Open for {commafy(caseData.price * selectedNumber)}
                </Button>

                <Button
                  variant="secondary"
                  size="md"
                  className="w-full"
                  onClick={() => {}}
                >
                  Demo Spin
                </Button>
              </div>
            </div>
          </div>

          {/* Spinners Container - Now matches height with case container */}
          <div className="flex h-[384px] w-full gap-4 lg:max-w-5xl">
            {Array.from({ length: selectedNumber }).map((_, index) => (
              <div
                key={index}
                className="flex-1"
                style={{
                  transform: selectedNumber > 1 ? "rotate(90deg)" : "none",
                  transformOrigin: "center center",
                  height: selectedNumber > 1 ? "100%" : "auto",
                }}
              >
                <Spinner
                  currentRound={-1}
                  state={spinnerState}
                  type="normal"
                  propStyling={`h-full w-full ${
                    selectedNumber > 1 ? "-rotate-90" : ""
                  }`}
                  seat={index}
                  currentCrate={caseData}
                  useRoundElapseTime={0}
                  winning_item={winningItem?.data?.[0] ?? undefined}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Case Contains Section */}
        <div className="mt-4 rounded-lg p-4 md:p-6">
          <h2 className="mb-4 flex items-center gap-1 text-sm text-white md:mb-6 md:text-base">
            <Icons.CaseIcon className="size-3 md:size-4" />
            Case Contains
          </h2>
          <div
            className="mx-auto grid gap-4 md:gap-8"
            style={{
              gridTemplateColumns: `repeat(auto-fill, minmax(120px, 1fr))`,
            }}
          >
            {caseData.skins?.map((item, index) => {
              const borderColor = getPriceColor(item.price, caseData.skins);
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className="group relative flex h-32 w-full flex-col items-center justify-center overflow-hidden rounded-lg border bg-gray-17/[.4] transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-gold-main hover:shadow-lg md:h-40"
                  style={{
                    borderColor: `${borderColor}33`,
                  }}
                >
                  <div
                    className="absolute -left-7 -top-16 h-[53px] w-[181px] blur-[27px]"
                    style={{
                      background: `radial-gradient(50% 50% at 50% 50%, ${borderColor} 0%, ${borderColor}00 100%)`,
                    }}
                  />

                  <div
                    className="absolute bottom-0 left-0 h-1 w-full rounded-b-lg"
                    style={{ backgroundColor: borderColor }}
                  />

                  <div className="relative h-16 w-24 md:h-20 md:w-28">
                    <Icons.CsgoldVector className="absolute left-0 top-0 size-full" />
                    <Image
                      src={item.imageUrl}
                      alt={item.name}
                      fill
                      className="object-contain transition-transform duration-300 will-change-transform group-hover:rotate-3"
                    />
                  </div>
                  <span className="mt-2 max-w-full truncate px-2 text-xs text-white">
                    {item.name}
                  </span>
                  <span className="mt-1 text-xs text-gray-400 opacity-0 transition-all duration-300 group-hover:opacity-100">
                    {(item.odds * 100).toFixed(2)}%
                  </span>
                  <div className="mt-1 flex items-center text-gold-main">
                    <Icons.Coin className="mr-1 size-3" />
                    <span className="text-xs">{commafy(item.price)}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CaseDetailPage;
