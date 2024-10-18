"use client";

import "@/components/RestrictionPage/RestrictionPage.scss";
import { useAppContext } from "@/contexts/AppContext";
import { useEffect, useState } from "react";
import { Button } from "../Button";

const RestrictionPage = () => {
  const { me, logout, isSiteLoading } = useAppContext();
  const [isRestricted, setIsRestricted] = useState(false); // TODO: Implement restriction logic
  const [restrictionDuration, setRestrictionDuration] = useState(28); // TODO: Implement restriction logic (in hours)
  const [banText, setBanText] = useState("");

  useEffect(() => {
    if (!isSiteLoading) {
      if (me) {
        if (me.generalRestriction && me.generalRestriction.isRestricted) {
          setIsRestricted(true);
          if(me.generalRestriction.expiresAt) {
            // expiresAt: 2024-10-18T20:05:06.970Z
            const banDate = new Date(me.generalRestriction.expiresAt);
            const currentDate = new Date();
            const difference = banDate.getTime() - currentDate.getTime();
            const hours = Math.floor(difference / 1000 / 60 / 60);
            const days = Math.floor(hours / 24);
            const remainingHours = hours - days * 24;
            setRestrictionDuration(days * 24 + remainingHours);
            if (days > 0) {
              setBanText(`${days} days and ${remainingHours} hours`);
            } else {
              setBanText(`${remainingHours} hours`);
            }
          }
        }
      } else {
        setIsRestricted(false);
      }
    }
  }, [me, isSiteLoading]);

  return (
    <>
      {isRestricted && (
        <div className="restriction-background">
          <div className="restriction-container">
            <div className="restriction-header">
              <h1>YOU ARE BANNED</h1>
            </div>
            <div className="restriction-body">
              <p className="restriction-ban-text">
                {me?.generalRestriction.expiresAt ? (
                  <>
                    You are banned for <span>{banText}</span>.
                  </>
                ) : (
                  <>
                    You have been permanently banned from csgold.bet
                  </>
                )}
              </p>
              <p className="restriction-reason"><span>Reason:</span> {me?.generalRestriction.description}</p>
            </div>
            <div className="restriction-button-box">
              <Button
                type="primary"
                size="medium"
                className="restriction-button"
                onClick={logout}
              >
                LOG OUT
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};


export { RestrictionPage };
