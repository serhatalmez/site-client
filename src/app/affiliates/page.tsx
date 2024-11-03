"use client";

import "@/app/affiliates/page.scss";

import { CodeData } from "@/app/affiliates/components/CodeData";
import { LevelData } from "@/app/affiliates/components/LevelData";
import { Overview } from "@/app/affiliates/components/Overview";
import { Stats } from "@/app/affiliates/components/Stats";
import {
  AffiliatesContextProvider,
  useAffiliatesContext,
} from "@/contexts/AffiliatesContext";

const AffiliatesPage = () => {
  const { loading } = useAffiliatesContext();

  return (
    <div className="scoped-class-pages-player-affiliates">
      <div className="w-100 position-relative">
        <div
          className={`row w-100 part-top m-0 p-0 ${loading ? "blurred" : ""}`}
          key={`loaded-${loading}`}
        >
          <div className="col affiliate-data m-0 p-0">
            <h4>AFFILIATES</h4>

            <CodeData />
            <LevelData />
          </div>

          <div className="col overview m-0 p-0">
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
