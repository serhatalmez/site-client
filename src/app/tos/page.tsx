import React from "react";
import { tosMatters } from "@/app/tos/constants/matters";

import "@/app/tos/page.scss";

function TOS() {
  return (
    <div className="scoped-class-pages-tos selectable">
      <h5>TERMS OF SERVICE</h5>

      <p>
        Please read the terms & conditions of this site before accessing or
        using the website. By accessing and using the website, you agree to be
        bound and lawful to the following terms and conditions.
      </p>

      {tosMatters.map((tosMatter, index) => (
        <div className="" key={`tos-matter-${index}`}>
          <h6>
            {index + 1}. {tosMatter.title}
          </h6>
          <p dangerouslySetInnerHTML={{ __html: tosMatter.explanation }} />
        </div>
      ))}

      <p>
        Using Gains.GG as a trading platform may result in your account being
        locked.
      </p>
    </div>
  );
}

export default TOS;
