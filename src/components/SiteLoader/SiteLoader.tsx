"use client";

import Image from "next/image";

import { useAppContext } from "@/contexts/AppContext";

import "@/components/SiteLoader/SiteLoader.scss";

const SiteLoader = () => {
  const { isSiteLoading } = useAppContext();

  return (
    <div className="site-loader-wrapper">
      <div className={`site-loader ${!isSiteLoading && "hide"}`}>
        <div className="loading-icon">
          <Image
            src="/assets/img/app/logo-icon.gif"
            alt="Loading"
            width={200}
            height={200}
          />
        </div>
      </div>
    </div>
  );
};

export { SiteLoader };
