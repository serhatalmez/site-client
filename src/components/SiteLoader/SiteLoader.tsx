"use client";

import { useAppContext } from "@/contexts/AppContext";
import "@/components/SiteLoader/SiteLoader.scss";

const SiteLoader = () => {
    const { isSiteLoading } = useAppContext();

    return (
        <div className="site-loader-wrapper">
            <div className={`site-loader ${!isSiteLoading && "hide"}`}>
                <div className="loading-icon">
                    <div className="sprite-animation">
                    </div>
                </div>
            </div>
        </div>
    );
};

export { SiteLoader };
