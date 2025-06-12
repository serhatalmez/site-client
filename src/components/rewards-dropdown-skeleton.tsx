/* eslint-disable react/display-name */
"use client";

import { memo } from "react";

import { cn } from "@/lib/utils";

interface RewardsDropdownSkeletonProps {
  dropDownOpen: boolean;
  className?: string;
  onMouseLeave?: () => void;
  depositCasesCount?: number;
  rakeCasesCount?: number;
}

const RewardCaseSkeletonItem = memo(
  ({ index, isLast = false }: { index: number; isLast?: boolean }) => (
    <div
      className={`flex w-full items-center justify-between p-2 pb-2.5 ${!isLast ? "border-b border-light-5" : ""}`}
      style={{
        animation: "fadeInUp 0.3s ease-out forwards",
        animationDelay: `${index * 100}ms`,
        opacity: 0,
      }}
    >
      {/* Left side - Image and name */}
      <div className="flex items-center gap-2">
        {/* Case image skeleton */}
        <div className="h-[26px] w-[36px] animate-pulse rounded bg-dark-1" />

        {/* Case name skeleton */}
        <div className="h-4 w-20 animate-pulse rounded bg-dark-1" />
      </div>

      {/* Right side - Button skeleton */}
      <div className="flex items-center gap-2">
        <div className="h-8 w-16 animate-pulse rounded bg-dark-1" />
      </div>
    </div>
  ),
);

const RakeCaseSkeletonItem = memo(
  ({
    index,
    isLast = false,
    showTimer = false,
  }: {
    index: number;
    isLast?: boolean;
    showTimer?: boolean;
  }) => (
    <div
      className={`flex w-full items-center justify-between p-2 pb-2.5 ${!isLast ? "border-b border-light-5" : ""}`}
      style={{
        animation: "fadeInUp 0.3s ease-out forwards",
        animationDelay: `${index * 100}ms`,
        opacity: 0,
      }}
    >
      {/* Left side - Image and name */}
      <div className="flex items-center gap-2">
        {/* Rake case image skeleton */}
        <div className="h-6 w-9 animate-pulse rounded bg-dark-1" />

        {/* Rake case name skeleton */}
        <div className="h-4 w-24 animate-pulse rounded bg-dark-1" />
      </div>

      {/* Right side - Button with timer or claim */}
      <div className="flex items-center gap-2">
        {showTimer ? (
          <div className="flex w-24 items-center gap-1">
            {/* Clock icon skeleton */}
            <div className="size-4 animate-pulse rounded bg-dark-1" />
            {/* Timer text skeleton */}
            <div className="h-4 w-12 animate-pulse rounded bg-dark-1" />
          </div>
        ) : (
          <div className="h-8 w-16 animate-pulse rounded bg-dark-1" />
        )}
      </div>
    </div>
  ),
);

export const RewardsDropdownSkeleton = memo(
  ({
    dropDownOpen,
    className,
    onMouseLeave,
    depositCasesCount = 2,
    rakeCasesCount = 3,
  }: RewardsDropdownSkeletonProps) => {
    return (
      <>
        <style>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

        <div
          className={cn(
            "fixed z-[9999] md:w-[300px] w-full mt-2 overflow-hidden transition-all duration-300 flex-col border-light-5 rounded bg-dark-2 text-white shadow-lg",
            className,
            onMouseLeave ? onMouseLeave : undefined,
            dropDownOpen ? `border` : "h-0",
          )}
        >
          <div className="hide-scrollbar flex w-full flex-col">
            {/* Deposit cases skeleton */}
            {Array.from({ length: depositCasesCount }, (_, index) => (
              <RewardCaseSkeletonItem
                key={`deposit-skeleton-${index}`}
                index={index}
                isLast={index === depositCasesCount - 1 && rakeCasesCount === 0}
              />
            ))}

            {/* Rake cases skeleton */}
            {Array.from({ length: rakeCasesCount }, (_, index) => (
              <RakeCaseSkeletonItem
                key={`rake-skeleton-${index}`}
                index={depositCasesCount + index}
                isLast={index === rakeCasesCount - 1}
                showTimer={Math.random() > 0.5} // Randomly show timer or claim button
              />
            ))}
          </div>
        </div>
      </>
    );
  },
);

RewardsDropdownSkeleton.displayName = "RewardsDropdownSkeleton";
