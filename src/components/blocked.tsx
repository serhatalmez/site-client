"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { useAppStore } from "@/features/app/store";
import { useSiteConfig } from "@/hooks/useSiteConfig";

const BlockedPage = () => {
  const { serverInfo } = useAppStore();
  const [blockedCountry, setBlockedCountry] = useState<string | null>(null);
  const siteConfig = useSiteConfig();

  useEffect(() => {
    if (serverInfo?.blockedCountry) {
      setBlockedCountry(serverInfo.blockedCountry);
    }
  }, [serverInfo]);

  if (blockedCountry === null) {
    return;
  }

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center bg-dark-4/25 backdrop-blur-sm">
      <div className="border-modal-b rounded-md border bg-dark-4 p-6 text-center shadow-md">
        <Image
          src="https://cdn.csgold.bet/assets/v2/logo.svg"
          alt="CSGODIAMONDS"
          width={123}
          height={24}
          className="size-10 w-full"
          priority
        />

        <div className="my-7 flex flex-col gap-2 border border-error-toast bg-gradient-to-t from-transparent to-error-toast/10 px-1 py-2">
          <div className="text-xl text-white">
            {siteConfig.brandName} is not available in your country.
          </div>
          <div className="text-sm text-foreground">{blockedCountry}</div>
        </div>

        <div className="flex max-w-[535px] flex-col gap-2">
          <div className="text-xl text-white">
            Why is my country blacklisted?
          </div>

          <div className="text-base text-foreground">
            Our licensing and regulatory obligations prevent us from allowing
            users in {blockedCountry} to access our site. If you believe this
            restriction was applied wrongfully, try disabling any VPN or proxy
            connections and attempt again. If the issue persists, feel free to
            reach out to our support team at{" "}
            <a
              href={`mailto:${siteConfig.supportEmail}`}
              className="text-white underline"
            >
              {siteConfig.supportEmail}
            </a>{" "}
            for assistance.
          </div>
        </div>
      </div>
    </div>
  );
};

export { BlockedPage };

