import React, { useEffect, useState, useRef } from "react";
import Game from "@/app/crash/components/Game/Game";
import CrashHistory from "@/app/crash/components/History/History";

import "@/app/crash/page.scss";

const CrashPage = () => {
  return (
    <div className="scoped-class-pages-games-crash">
      <Game />
      <CrashHistory />
    </div>
  );
};

export default CrashPage;
