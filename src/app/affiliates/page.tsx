"use client";

import {
  AffiliatesContextProvider,
  useAffiliatesContext,
} from "@/contexts/AffiliatesContext";

import { CodeData } from "@/app/affiliates/components/CodeData";
import { LevelData } from "@/app/affiliates/components/LevelData";
import { Overview } from "@/app/affiliates/components/Overview";
import { Stats } from "@/app/affiliates/components/Stats";

import "@/app/affiliates/page.scss";

const AffiliatesPage = () => {
  const { loading } = useAffiliatesContext();

  return (
    <div className="scoped-class-pages-player-affiliates">
      <div className="w-100 position-relative">
        <div
          className={`row m-0 p-0 w-100 part-top ${loading ? "blurred" : ""}`}
          key={`loaded-${loading}`}
        >
          <div className="col m-0 p-0 affiliate-data">
            <h4>AFFILIATES</h4>

            <CodeData />
            <LevelData />
          </div>

          <div className="col m-0 p-0 overview">
            <h4>OVERVIEW</h4>
            <Overview />
          </div>
        </div>

        {/* {loading && <UtilsLoader />} */}
      </div>

      <Stats />
    </div>
  );
};

const AffiliatesPageWrapper = () => {
  return (
    <AffiliatesContextProvider>
      <AffiliatesPage />
    </AffiliatesContextProvider>
  );
};

export default AffiliatesPageWrapper;
