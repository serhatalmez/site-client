import React from "react";

import { LogoArea } from "../app-siderbar-logo-area";
import LogoAreaMobile from "../logo-mobile";

function HeaderLogo() {
  return (
    <div className="ml-[-7px]">
      <span className="hidden lg:block">
        <LogoArea />
      </span>
      <span className="block lg:hidden">
        <LogoAreaMobile />
      </span>
    </div>
  );
}

export default HeaderLogo;
