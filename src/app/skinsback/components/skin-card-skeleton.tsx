/* eslint-disable react/display-name */
"use client";

import { memo } from "react";

const SkinCardSkeletonTile = memo(
  ({ index, inCart = false }: { index: number; inCart?: boolean }) => {
    if (inCart) {
      return (
        <div
          className="flex h-[75px] items-center overflow-hidden rounded-sm border border-[#202430] bg-dark-2 p-3"
          style={{
            animation: "fadeInUp 0.4s ease-out forwards",
            animationDelay: `${index * 80}ms`,
            opacity: 0,
          }}
        >
          <div className="relative flex h-full w-[100px] shrink-0 items-center justify-center">
            <div className="relative">
              <div className="size-20 animate-pulse rounded-sm bg-dark-1" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="size-8 animate-pulse rounded-full bg-dark-1 opacity-50" />
              </div>
            </div>
          </div>

          <div className="flex flex-1 items-center gap-2">
            <div className="size-4 animate-pulse rounded-sm bg-dark-1" />
            <div className="h-5 w-20 animate-pulse rounded-sm bg-dark-1" />
          </div>

          <div className="size-8 animate-pulse rounded-sm bg-dark-1" />
        </div>
      );
    }

    return (
      <div
        className="group relative grid cursor-pointer grid-rows-[1fr_auto_auto_auto] gap-4 overflow-hidden rounded-sm border border-[#202430] bg-dark-4 p-4"
        style={{
          background: `radial-gradient(73% 54.75% at 4.67% 0%, #2B2F3E 0%, #191B22 100%)`,
          animation: "fadeInUp 0.4s ease-out forwards",
          animationDelay: `${index * 80}ms`,
          opacity: 0,
        }}
      >
        <div className="flex items-center justify-center">
          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center">
              <div className="relative">
                <div className="size-44 animate-pulse rounded-sm bg-dark-1" />

                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="size-12 animate-pulse rounded-full bg-dark-1 opacity-35" />
                </div>
              </div>
            </div>

            {index % 3 === 0 && (
              <div className="flex flex-col gap-2">
                <div className="size-[30px] animate-pulse rounded-sm bg-dark-1" />
                <div className="size-[30px] animate-pulse rounded-sm bg-dark-1" />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="h-3 w-20 animate-pulse rounded-sm bg-dark-1" />
          <div className="h-4 w-32 animate-pulse rounded-sm bg-dark-1" />
        </div>

        <div className="flex items-center gap-2">
          <div className="size-4 animate-pulse rounded-sm bg-dark-1" />
          <div className="h-5 w-24 animate-pulse rounded-sm bg-dark-1" />
        </div>

        {index % 2 === 0 && (
          <div className="flex items-center justify-between">
            <div className="h-4 w-16 animate-pulse rounded-sm bg-dark-1" />
            <div className="flex items-center gap-2">
              <div className="h-4 w-12 animate-pulse rounded-sm bg-dark-1" />
              <div className="size-4 animate-pulse rounded-sm bg-dark-1" />
            </div>
          </div>
        )}
      </div>
    );
  },
);

interface SkinCardSkeletonProps {
  count?: number;
  inCart?: boolean;
  layout?: "grid" | "list";
}

export const SkinCardSkeleton = memo(
  ({ count = 5, inCart = false, layout = "grid" }: SkinCardSkeletonProps) => {
    const containerClasses =
      inCart || layout === "list"
        ? "flex w-full flex-col gap-3"
        : "mt-4 grid grid-cols-4 justify-center gap-5 max-[1915px]:grid-cols-3 max-md:grid-cols-2";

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

        <div className={containerClasses}>
          {Array.from({ length: count }, (_, index) => (
            <SkinCardSkeletonTile
              key={`skin-card-skeleton-${index}`}
              index={index}
              inCart={inCart}
            />
          ))}
        </div>
      </>
    );
  },
);
