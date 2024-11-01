"use client";

import React from "react";

// import "@/app/roulette/components/BetContainer/Loader/Loader.scss";

const Loader = () => {
  return (
    <div className="scoped-class-components-games-roulette-betcontainer-loader">
      <div className="loader"></div>
      <span>Waiting for players...</span>
    </div>
  );
};

export { Loader };
