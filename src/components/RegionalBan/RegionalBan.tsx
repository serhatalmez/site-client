"use client";

import "@/components/RegionalBan/RegionalBan.scss";

import Image from "next/image";
import { useEffect, useState } from "react";

import { useAppContext } from "@/contexts/AppContext";

const RegionalBan = () => {
  const { me, isSiteLoading } = useAppContext();
  const [isRestricted, setIsRestricted] = useState(false);

  useEffect(() => {
    if (!isSiteLoading) {
      if (me) {
        // TODO: Implement restriction logic
        setIsRestricted(true);
      } else {
        setIsRestricted(false);
      }
    }
  }, [me, isSiteLoading]);

  return (
    <>
      {isRestricted && (
        <div className="regional-background">
          <div className="regional-container">
            <div className="regional-header">
              {/* <LogoArea /> */}
              <Image
                src="/assets/logo.svg"
                alt="Logo"
                width={140}
                height={60}
              />
            </div>
            <div className="regional-body">
              <div className="text-wrapper">
                <p className="regional-ban-text">
                  Sorry, CSGold isn’t available in your region yet.
                </p>
                <p className="regional-reason">
                  Due to the laws in your country, we cannot accept players from{" "}
                  .
                </p>
              </div>
              <p className="text-white">
                If you’re on Virtual Private Network (VPN) consider turning it
                off.
              </p>
              <a href="" className="text-underline">
                <p>Contact Support</p>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export { RegionalBan };
