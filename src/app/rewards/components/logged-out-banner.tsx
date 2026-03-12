import { Trans } from "@lingui/react/macro";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";

function LoggedOutBanner() {
  return (
    <div className="relative mt-4 flex flex-col gap-4 rounded-sm md:overflow-hidden">
      <div className="z-50 text-2xl font-semibold">
        <Trans id="rewards.loggedOut.title.1">Enjoy Premier Rewards at </Trans>
        CSGODIAMONDS!
      </div>
      <div className="z-50 text-sm font-medium text-light-4 lg:w-2/3">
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
    </div>
  );
}

export default LoggedOutBanner;
