import { Instagram, Music2, Youtube } from "lucide-react";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";

const CreatorProgramFooter = () => {
  return (
    <div className="mt-12 w-full">
      <div className="mx-auto max-w-7xl">
        <div className="relative h-[300px] md:h-[248px]">
          <div className="absolute inset-0 rounded-xl border border-dashed border-white/40">
            <div className="absolute inset-[14px] rounded-lg bg-black/20 backdrop-blur-sm">
              <Image
                src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/rewards/rewards/creatorbanner.webp"
                alt="Creator Program Background"
                fill
                className="rounded-xl object-cover"
              />

              <div className="relative flex h-full flex-col items-center justify-center p-4">
                <Image
                  src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/rewards/rewards/camera.webp"
                  alt="Camera Icon"
                  width={52}
                  height={52}
                  className="mb-4"
                />

                <h2 className="text-center text-2xl font-bold text-[#CDCDCD] md:text-4xl">
                  Creator Program
                </h2>

                <p className="mt-3 max-w-[580px] text-center text-xs text-white/90 md:text-sm">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                  do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                  Ut enim ad minim veniam, quis nostrud
                </p>

                <div className="mt-6 flex flex-col items-center gap-2 md:absolute md:right-4 md:top-4 md:mt-0 md:flex-row md:gap-5">
                  <span className="text-xs text-white/50">
                    Supported socials:
                  </span>
                  <div className="flex gap-2">
                    <div className="flex size-7 items-center justify-center rounded-full bg-white/10">
                      <Instagram className="size-3.5 text-white" />
                    </div>
                    <div className="flex size-7 items-center justify-center rounded-full bg-white/10">
                      <Music2 className="size-3.5 text-white" />
                    </div>
                    <div className="flex size-7 items-center justify-center rounded-full bg-white/10">
                      <Youtube className="size-3.5 text-white" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 w-full px-4 md:absolute md:bottom-4 md:right-4 md:mt-0 md:w-auto md:px-0">
                  <div className="relative isolate">
                    <div className="absolute -z-10 size-full rounded-sm bg-white/5 blur-lg" />
                    <Button className="relative w-full bg-white/5 px-4 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_4px_rgba(255,255,255,0.1)] backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:shadow-[inset_0_2px_8px_rgba(255,255,255,0.2)] md:w-auto">
                      Join Now
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorProgramFooter;
