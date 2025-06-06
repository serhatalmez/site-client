/* eslint-disable react/display-name */
"use client";

import { memo } from "react";

const BattleSkeletonTile = memo(({ index }: { index: number }) => (
  <div
    className="flex flex-col gap-2"
    style={{
      animation: "fadeInUp 0.4s ease-out forwards",
      animationDelay: `${index * 80}ms`,
      opacity: 0,
    }}
  >
    <div className="flex h-full flex-row gap-2">
      <div
        className="relative flex w-full flex-col items-start justify-between rounded-lg border-l-2 p-4 md:h-32 md:flex-row md:items-center md:gap-8 md:px-6 md:py-0"
        style={{
          background: "linear-gradient(90deg, #2B2822 0%, #191B22 19.88%)",
          boxShadow: "inset 0px 0px 0px 1px #202430",
          borderLeftColor: "#FFC91A",
        }}
      >
        <div className="w-full shrink-0 md:w-72">
          <div className="flex items-center gap-3">
            {Array.from({ length: 2 }, (_, i) => (
              <div
                key={`slot-${i}`}
                className="flex flex-col items-center gap-4"
              >
                <div className="relative">
                  <div className="size-12 animate-pulse  bg-dark-1" />
                </div>
              </div>
            ))}

            <div className="mx-2 flex items-center justify-center"></div>

            {Array.from({ length: 2 }, (_, i) => (
              <div
                key={`empty-slot-${i}`}
                className="flex flex-col items-center gap-2"
              >
                <div className="size-12 animate-pulse  bg-dark-1 opacity-50" />
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex h-[96px] w-full items-center justify-start overflow-hidden rounded-lg border border-dark-1 bg-dark-4">
          <div className="relative flex h-full w-[600px] items-center px-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div
                key={`case-${i}`}
                className="mr-4 flex flex-col items-center gap-2"
              >
                <div className="size-12 animate-pulse rounded bg-dark-1" />
              </div>
            ))}
          </div>
        </div>

        <div className="w-full shrink-0 md:w-56">
          <div className="flex w-full items-center justify-between md:justify-end md:gap-8">
            <div className="flex flex-col gap-1 md:items-center md:gap-2">
              <div className="h-4 w-16 animate-pulse rounded bg-dark-1" />
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="size-4 animate-pulse rounded-full bg-dark-1" />
                <div className="h-5 w-12 animate-pulse rounded bg-dark-1" />
              </div>
            </div>
            <div className="w-24 md:w-auto">
              <div className="h-10 w-24 animate-pulse rounded bg-dark-1" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
));

const BattleHistorySkeletonTile = memo(({ index }: { index: number }) => (
  <div
    className="flex flex-col gap-2"
    style={{
      animation: "fadeInUp 0.4s ease-out forwards",
      animationDelay: `${index * 80}ms`,
      opacity: 0,
    }}
  >
    <div className="flex h-full flex-row gap-2">
      <div className="hidden md:flex">
        <div className="flex w-full items-center justify-center rounded-lg border border-dark-1 bg-dark-2 p-2">
          <div className="size-4 animate-pulse rounded bg-dark-1" />
        </div>
      </div>

      <div
        className="relative flex w-full flex-col items-start justify-between rounded-lg p-4 md:h-32 md:flex-row md:items-center md:gap-8 md:px-6 md:py-0"
        style={{
          background: "#191B22",
          boxShadow: "inset 0px 0px 0px 1px #202430",
        }}
      >
        <div className="w-full shrink-0 md:w-72">
          <div className="flex items-center gap-3">
            {Array.from({ length: 4 }, (_, i) => (
              <div
                key={`slot-${i}`}
                className="flex flex-col items-center gap-2"
              >
                <div className="relative p-4">
                  <div className="size-8 animate-pulse  bg-dark-1" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex h-[96px] w-full items-center justify-start overflow-hidden rounded-lg border border-dark-1 bg-dark-4">
          <div className="relative flex h-full w-[600px] items-center px-4">
            {Array.from({ length: 4 }, (_, i) => (
              <div
                key={`case-${i}`}
                className="mr-4 flex flex-col items-center gap-2"
              >
                <div className="size-12 animate-pulse rounded bg-dark-1" />
              </div>
            ))}
          </div>
        </div>

        <div className="w-full shrink-0 md:w-56">
          <div className="flex w-full items-center justify-between md:justify-end md:gap-8">
            <div className="flex flex-col gap-1 md:items-center md:gap-2">
              <div className="h-4 w-16 animate-pulse rounded bg-dark-1" />
              <div className="flex items-center gap-1.5 md:gap-2">
                <div className="size-4 animate-pulse rounded-full bg-dark-1" />
                <div className="h-5 w-12 animate-pulse rounded bg-dark-1" />
              </div>
            </div>
            <div className="w-24 md:w-auto">
              <div className="h-10 w-24 animate-pulse rounded bg-dark-1" />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="flex justify-center md:hidden">
      <div className="flex w-full items-center justify-center rounded-lg border border-dark-1 bg-dark-2 p-2">
        <div className="size-4 animate-pulse rounded bg-dark-1" />
      </div>
    </div>
  </div>
));

interface BattlesSkeletonProps {
  count?: number;
  isHistory?: boolean;
}

export const BattlesSkeleton = memo(
  ({ count = 5, isHistory = false }: BattlesSkeletonProps) => {
    return (
      <>
        <style>{`
        @keyframes fadeInUp {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>

        <div className="flex w-full flex-col gap-3">
          {Array.from({ length: count }, (_, index) =>
            isHistory ? (
              <BattleHistorySkeletonTile
                key={`history-skeleton-${index}`}
                index={index}
              />
            ) : (
              <BattleSkeletonTile key={`skeleton-${index}`} index={index} />
            ),
          )}
        </div>
      </>
    );
  },
);
