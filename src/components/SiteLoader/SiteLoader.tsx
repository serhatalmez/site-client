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
            src="/assets/logo.svg"
            alt="Loading"
            width={500}
            height={300}
          />
        </div>
      </div>
    </div>
  );
};

export { SiteLoader };
