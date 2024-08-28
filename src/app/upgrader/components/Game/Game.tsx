"use client";

import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/Button";

import { UpgraderGameProgress } from "@/app/upgrader/components/Game/Progress";
import { UpgraderGameInput } from "@/app/upgrader/components/Game/Input";
import { UpgraderGameOutput } from "@/app/upgrader/components/Game/Output";
import { useUpgraderContext } from "@/contexts/UpgraderContext/UpgraderContext";

import "@/app/upgrader/components/Game/Game.scss";

const UpgraderGame = () => {
  const { placeBet } = useUpgraderContext();

  return (
    <div className="scoped-class-games-upgrader-game">
      <div className="hexagon-progress-container">
        <UpgraderGameProgress />
      </div>

      <div className="container-holder">
        <div className="box-container">
          <div className="box-el">
            <div className="wrap">
              <UpgraderGameInput />
            </div>
          </div>
        </div>

        <div className="box-container output-item">
          <div className="box-el out">
            <div className="wrap">
              <UpgraderGameOutput />
            </div>
          </div>
        </div>
      </div>

      <div className="upgrade-button">
        <Button onClick={() => placeBet()}>UPGRADE</Button>
      </div>
    </div>
  );
};

export { UpgraderGame };
