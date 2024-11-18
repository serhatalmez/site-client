import { Instagram, Music2, Youtube } from "lucide-react";
import Image from "next/image";
import React from "react";
import { Button } from "@/components/ui/button";

const CreatorProgramFooter = () => {
  return (
    <div className="mt-6 w-full px-4 sm:mt-8 sm:px-6 md:mt-12 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="relative h-[400px] sm:h-[350px] md:h-[300px] lg:h-[248px]">
          <div className="absolute inset-0 rounded-lg border border-dashed border-white/40 sm:rounded-xl">
            <div className="absolute inset-[10px] overflow-hidden rounded-lg bg-black/20 backdrop-blur-sm sm:inset-[14px]">
              <Image
                src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/rewards/rewards/creatorbanner.webp"
                alt="Creator Program Background"
                fill
                className="rounded-lg object-cover sm:rounded-xl"
                priority
              />

              {/* Main content wrapper with padding bottom for button space */}
              <div className="relative flex h-full flex-col items-center justify-center p-4 pb-20 sm:p-6 lg:p-8 lg:pb-8">
                {/* Camera Icon */}
                <div className="relative mb-3 h-10 w-10 sm:mb-4 sm:h-12 sm:w-12 md:h-[52px] md:w-[52px]">
                  <Image
                    src="https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/rewards/rewards/camera.webp"
                    alt="Camera Icon"
                    fill
                    className="object-contain"
                  />
                </div>

                {/* Title */}
                <h2 className="text-center text-xl font-bold text-[#CDCDCD] sm:text-2xl md:text-3xl lg:text-4xl">
                  Creator Program
                </h2>

                {/* Description with max width and padding */}
                <p className="mt-2 max-w-[300px] px-4 text-center text-xs text-white/90 sm:mt-3 sm:max-w-[400px] sm:text-sm md:max-w-[500px]">
                  Turn Your Best Casino Moments into Rewards.
                  <br />
                  Share Your Wins, Reactions, and Unforgettable Experiences.
                  <br />
                  Join Our Discord Creator Community for more information.
                </p>

                {/* Social Icons Section */}
                <div className="mt-4 flex flex-col items-center gap-2 sm:mt-6 lg:absolute lg:right-4 lg:top-4 lg:mt-0 lg:flex-row lg:gap-5">
                  <span className="hidden text-xs text-white/50 sm:block">
                    Supported socials:
                  </span>
                  <div className="flex gap-2">
                    {[Instagram, Music2, Youtube].map((Icon, index) => (
                      <div
                        key={index}
                        className="flex size-6 items-center justify-center rounded-full bg-white/10 transition-colors duration-200 hover:bg-white/20 sm:size-7"
                      >
                        <Icon className="size-3 text-white sm:size-3.5" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Button Section with improved positioning */}
                <div className="absolute bottom-4 left-0 right-0 px-4 lg:left-auto lg:right-4 lg:px-0">
                  <div className="relative isolate mx-auto max-w-[300px] lg:max-w-none">
                    <div className="absolute -z-10 size-full rounded-sm bg-white/5 blur-lg" />
                    <Button className="relative w-full min-w-[140px] bg-white/5 px-6 py-2.5 text-sm font-medium text-white shadow-[inset_0_1px_4px_rgba(255,255,255,0.1)] backdrop-blur-sm transition-all duration-200 hover:bg-white/10 hover:shadow-[inset_0_2px_8px_rgba(255,255,255,0.2)] lg:w-auto">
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
