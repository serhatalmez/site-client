import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";

function LoggedOutBanner() {
  return (
    <div className="bg-rewards-banner relative flex size-full flex-col gap-6 rounded border border-white/5 p-8 md:h-[275px] md:overflow-hidden">
      <div className="h-[100px] scale-[2.2]  bg-[url(/assets/rewards/rewards-artwork-mobile.webp)] bg-contain bg-center bg-no-repeat md:hidden"></div>
      <div className="z-50 text-2xl font-semibold">
        <Trans id="rewards.loggedOut.title.1">Enjoy Premier Rewards at </Trans>
        CSGOLD!
      </div>
      <div className="z-50 text-lg leading-8 text-foreground lg:w-2/3">
        <Trans id="rewards.loggedOut.description">
          Tailored to suit players of all types, our program allows you to
          progress through levels and unlock daily, weekly, and monthly cases.
        </Trans>
      </div>
      <Button
        className="w-full md:w-fit"
        size="md"
        onClick={() =>
          window
            .open(
              `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth?provider=STEAM`,
              "_self",
            )
            ?.focus()
        }
      >
        <Trans id="rewards.loggedOut.tittle.2">Get Started</Trans>
      </Button>
      <div className="absolute right-[-75px] top-[-20px] hidden rotate-[-8deg] md:block">
        <div className="h-[389px] w-[517px] ">
          <Image
            src="/assets/rewards/rewards-artwork.webp"
            alt="Rewards Artwork"
            width={1000}
            height={1000}
          />
        </div>
      </div>
    </div>
  );
}

export default LoggedOutBanner;
