import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { FaGoogle } from "react-icons/fa";

const CreatorProgramBanner = () => {
  return (
    <div className="flex w-full flex-col gap-3">
      <span className="text-xs text-light-4 font-semibold">
        Creator Program
      </span>
      <div className="relative overflow-hidden rounded-lg bg-dark-1">
        <div className="relative grid grid-cols-5">
          <div className="z-10 col-span-3 flex flex-col justify-center gap-3 p-6 sm:col-span-3 md:col-span-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold text-white">
                  <Trans id="creatorProgram.title">Creator Program</Trans>
                </h2>
              </div>

              <p className="w-full text-sm text-light-4 font-medium">
                <Trans id="creatorProgram.description">
                  Turn your best casino moments into rewards. Share your wins,
                  reactions, and unforgettable experiences.
                </Trans>
              </p>
            </div>

            <div className="mt-2 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button
                variant="default"
                onClick={() =>
                  (window.location.href = "mailto:marketing@csgodiamonds.com")
                }
                className="flex items-center gap-2 bg-[#4285F4] font-semibold text-white hover:bg-[#3367D6]"
              >
                <FaGoogle className="size-4" />
                <Trans id="creatorProgram.applyNow">Apply Now</Trans>
              </Button>
              <span className="text-xs text-light-4 font-medium">
                <Trans id="creatorProgram.emailInfo">
                  Send an email for more info
                </Trans>
              </span>
            </div>
          </div>

          <div className="relative col-span-2 flex items-center justify-center overflow-visible sm:col-span-2 md:col-span-1">
            <div className="absolute bottom-0 right-0">
              <div className="absolute -bottom-20 -right-6">
                <div className="relative h-60 w-80">
                  <Image
                    src={"/assets/rewards/rewards-artwork.webp"}
                    alt="Case"
                    width={400}
                    height={300}
                    className="translate-x-4 translate-y-4 rotate-[-8deg] object-contain sm:translate-x-6 sm:translate-y-6 md:translate-x-8 md:translate-y-8"
                  />
                  <div className="absolute top-5 size-32 rounded-full text-primary opacity-20 blur-2xl sm:size-40 md:size-48"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorProgramBanner;
