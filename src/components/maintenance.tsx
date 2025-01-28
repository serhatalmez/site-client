"use client";

import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { Icons } from "@/constants/icons";
import { settings } from "@/utils/settings";

import { Button } from "./ui/button";

const MaintenancePage = () => {
  return (
    <div
      className={twMerge(
        "fixed z-[99999999] flex h-screen w-screen items-center justify-center bg-dark-main",
      )}
    >
      <div className="relative flex size-full justify-center py-16 max-md:py-8">
        <div className="absolute left-0 top-32 h-full max-md:top-24 max-md:opacity-50">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 1920 874"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g filter="url(#filter0_f_0_1)">
              <ellipse
                cx="999.579"
                cy="1213.58"
                rx="1207.98"
                ry="813.418"
                fill="url(#paint0_radial_0_1)"
              />
            </g>
            <g
              className="mix-blend-plus-lighter"
              opacity="0.85"
              filter="url(#filter1_f_0_1)"
            >
              <ellipse
                cx="947.308"
                cy="926.415"
                rx="781.519"
                ry="526.251"
                fill="url(#paint1_radial_0_1)"
              />
            </g>
            <defs>
              <filter
                id="filter0_f_0_1"
                x="-608.403"
                y="0.163574"
                width="3215.96"
                height="2426.84"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
              >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                />
                <feGaussianBlur
                  stdDeviation="200"
                  result="effect1_foregroundBlur_0_1"
                />
              </filter>
              <filter
                id="filter1_f_0_1"
                x="-234.211"
                y="0.163574"
                width="2363.04"
                height="1852.5"
                filterUnits="userSpaceOnUse"
                color-interpolation-filters="sRGB"
              >
                <feFlood flood-opacity="0" result="BackgroundImageFix" />
                <feBlend
                  mode="normal"
                  in="SourceGraphic"
                  in2="BackgroundImageFix"
                  result="shape"
                />
                <feGaussianBlur
                  stdDeviation="200"
                  result="effect1_foregroundBlur_0_1"
                />
              </filter>
              <radialGradient
                id="paint0_radial_0_1"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(999.579 1213.58) rotate(90) scale(813.418 1207.98)"
              >
                <stop stop-color="#FFC91A" />
                <stop offset="1" stop-color="#FFC91A" stop-opacity="0.25" />
              </radialGradient>
              <radialGradient
                id="paint1_radial_0_1"
                cx="0"
                cy="0"
                r="1"
                gradientUnits="userSpaceOnUse"
                gradientTransform="translate(947.308 926.415) rotate(90) scale(526.251 781.519)"
              >
                <stop stop-color="#FFC91A" />
                <stop offset="1" stop-color="#FFC91A" stop-opacity="0.25" />
              </radialGradient>
            </defs>
          </svg>
        </div>
        <div className="absolute bottom-0 left-0 flex w-full justify-center max-md:hidden">
          <Image
            src={"/assets/v2/maintenance/maintenance-artwork.png"}
            alt="Maintenance Artwork"
            width={1154}
            height={650}
          />
        </div>
        <div className="absolute bottom-0 left-0 flex h-2/5 w-full justify-center bg-maintenance-bg bg-cover bg-center md:hidden" />

        <div className="flex flex-col items-center gap-12 max-md:gap-7">
          <Image
            src={
              settings.eventMode !== "xmas"
                ? "https://cdn.csgold.bet/assets/v2/logo.svg"
                : "https://cdn.csgold.bet/assets/v2/xmas/xmas-logo-v2.svg"
            }
            alt="CSGOLD.bet"
            width={205}
            height={52}
            priority
          />{" "}
          <div className="flex flex-col items-center justify-center gap-7">
            <div className="text-3xl font-semibold text-white">
              Lorem Ipsum!
            </div>
            <div className="w-3/5 text-center text-xl font-medium text-foreground/70">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </div>
            <div className="flex items-center justify-center gap-2">
              <Button variant={"secondary"} size={"icon"} onClick={() => {}}>
                <Icons.Discord />
              </Button>
              <Button variant={"secondary"} size={"icon"} onClick={() => {}}>
                <Icons.Twitter />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export { MaintenancePage };
