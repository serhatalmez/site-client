import React from "react";

import { LogoArea } from "../app-siderbar-logo-area";
import LogoAreaMobile from "../logo-mobile";

function HeaderLogo() {
  return (
    <>
      <span className="hidden lg:block">
        <LogoArea />
      </span>
      <span className="block lg:hidden">
        <LogoAreaMobile />
      </span>
    </>
  );
}

export default HeaderLogo;
