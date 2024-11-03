"use client";

import "@/app/roulette/components/BetContainer/Loader/Loader.scss";

import React from "react";

const Loader = () => {
  return (
    <div className="scoped-class-components-games-roulette-betcontainer-loader">
      <div className="loader" />
      <span>Waiting for players...</span>
    </div>
  );
};

export { Loader };
