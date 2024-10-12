"use client";

import "@/components/RestrictionPage/RestrictionPage.scss";
import { useAppContext } from "@/contexts/AppContext";
import { useState } from "react";
import { Button } from "../Button";

const RestrictionPage = () => {
  const { me } = useAppContext();
  const [isRestricted, setIsRestricted] = useState(true); // TODO: Implement restriction logic
  const [restrictionType, setRestrictionType] = useState("ban"); // TODO: Implement restriction logic
  const [restrictionDuration, setRestrictionDuration] = useState(28); // TODO: Implement restriction logic (in hours)

  let banText = "";
  // make a text like "1 days, 2 hours, 3 minutes"

  if (isRestricted) {
    let days = Math.floor(restrictionDuration / 24);
    let hours = restrictionDuration % 24;
    if (days > 0) {
      banText += `${days} days`;
    }

    if (hours > 0) {
      if (banText.length > 0) {
        banText += ", ";
      }
      banText += `${hours} hours`;
    }
  }

  return (
    <div className="restriction-background">
      {isRestricted && (
        <div className="restriction-container">
          <div className="restriction-header">
            <h1>YOU ARE BANNED</h1>
          </div>
          <div className="restriction-body">
            <p className="restriction-ban-text">You have been permanently banned from csgold.bet</p>
            <p className="restriction-reason"><span>Reason:</span> Lorem ipsum dolor sit amet consectieur</p>
          </div>
          <div className="restriction-button-box">
            <Button
              type="primary"
              size="medium"
              className="restriction-button"
            >
              LOG OUT
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};


export { RestrictionPage };
