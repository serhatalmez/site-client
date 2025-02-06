import { Instagram, Music2, Youtube } from "lucide-react";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";

const CreatorProgramFooter = () => {
  return (
    <div className="mt-6 w-full sm:mt-8 md:mt-12">
      <div className="mx-auto">
        <div className="relative h-52 w-full">
          <div className="relative w-full overflow-hidden rounded border border-gray-secondary bg-gray-secondary shadow-dark-secondary-box">
            <div className="absolute inset-0 grid auto-rows-[2.5rem] grid-cols-[repeat(auto-fill,2.5rem)] gap-2">
              <div className="absolute inset-0 bg-gradient-to-t from-gray-main to-transparent" />
              {[...Array(200)].map((_, i) => (
                <Icons.CsgoldVector key={i} className="size-10 text-gray-700" />
              ))}
              <div className="absolute inset-0 bg-gradient-to-b from-gray-main to-transparent" />
            </div>

            <div className="relative flex h-full flex-col items-center justify-between p-8 md:flex-row">
              {/* Social Media Section - Top Right */}
              <div className="absolute right-8 top-8 flex items-center gap-2">
                <span className="text-sm text-foreground">
                  Supported socials:
                </span>
                <div className="flex gap-2">
                  {[Instagram, Music2, Youtube].map((Icon, index) => (
                    <div
                      key={index}
                      className="flex size-6 items-center justify-center  hover:bg-white/20 "
                    >
                      <Icon className="size-4 text-white " />
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Content - Left Aligned */}
              <div className="flex flex-col items-start gap-3">
                <h2 className="text-3xl font-bold text-white">
                  Creator Program
                </h2>
                <p className="max-w-screen-sm text-sm text-foreground">
                  Turn Your Best Casino Moments into Rewards. Share Your Wins,
                  Reactions, and Unforgettable Experiences. Join Our Discord
                  Creator Community for more information.
                </p>

                <Button
                  variant="default"
                  size="sm"
                  onClick={() => window.open("https://discord.gg/hxbqpVvubT")}
                >
                  <span>Apply Now</span>
                </Button>
              </div>
              <Image
                src="https://cdn.csgold.bet/assets/v2/rewards/mac10.png"
                alt="Creator Program"
                width={350}
                height={350}
                className="relative left-24 top-14"
              />
              <Image
                src="https://cdn.csgold.bet/assets/v2/rewards/ak.png"
                alt="Creator Program"
                width={470}
                height={470}
                className="relative left-8"
              />
              <Image
                src="https://cdn.csgold.bet/assets/v2/rewards/gloves.png"
                alt="Creator Program"
                width={250}
                height={250}
                className="relative left-8 top-12"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreatorProgramFooter;
