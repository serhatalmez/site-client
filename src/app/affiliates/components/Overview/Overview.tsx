import React from "react";

import Image from "next/image";
import { useAffiliatesContext } from "@/contexts/AffiliatesContext";

import { Button } from "@/components/Button";

import { commafy } from "@/utils/commafy";

import "@/app/affiliates/components/Overview/Overview.scss";

function Overview() {
  const { affiliate, claimAffiliate } = useAffiliatesContext();

  if (!affiliate) return null;

  return (
    <div className="scoped-class-pages-affiliates-overview">
      <div className="data-entry gradient-border">
        <div className="icon-area">
          <Image
            src="/assets/img/affiliates/users.svg"
            alt="Affiliates Icon"
            width={24}
            height={24}
          />
        </div>
        <div className="info">
          <div className="title">AFFILIATES</div>
          <div className="amount">{affiliate.usersCount}</div>
        </div>
      </div>

      <div className="data-entry gradient-border">
        <div className="icon-area">
          <Image
            src="/assets/img/affiliates/depositors.svg"
            alt="Depositors Icon"
            width={24}
            height={24}
          />
        </div>
        <div className="info">
          <div className="title">DEPOSITORS</div>
          <div className="amount">{affiliate.uniqueDepositorsCount}</div>
        </div>
      </div>

      <div className="data-entry gradient-border">
        <div className="icon-area">
          <Image
            src="/assets/img/affiliates/totaldep.svg"
            alt="Total Wagered Icon"
            width={24}
            height={24}
          />
        </div>
        <div className="info">
          <div className="title">TOTAL WAGERED</div>
          <div className="amount">
            <Image
              src="/assets/img/app/chips.svg"
              alt="Chips Icon"
              width={24}
              height={24}
            />
            <span className="gradient-primary">
              {commafy(affiliate.totalWagered)}
            </span>
          </div>
        </div>
      </div>

      <div className="data-entry gradient-border">
        <div className="icon-area">
          <Image
            src="/assets/img/affiliates/totalwit.svg"
            alt="Total Earned Icon"
            width={24}
            height={24}
          />
        </div>
        <div className="info">
          <div className="title">TOTAL EARNED</div>
          <div className="amount">
            <Image
              src="/assets/img/app/chips.svg"
              alt="Chips Icon"
              width={24}
              height={24}
            />
            <span className="gradient-primary">
              {commafy(affiliate.totalEarnings)}
            </span>
          </div>
        </div>
      </div>

      <div className="data-entry gradient-border ext claim">
        <Button type="primary" onClick={claimAffiliate}>
          CLAIM
        </Button>
        <div className="info">
          <div className="title color-primary">AVAILABLE EARNINGS</div>
          <div className="amount">
            <Image
              src="/assets/img/app/chips.svg"
              alt="Chips Icon"
              width={24}
              height={24}
            />
            <span className="gradient-primary">
              {commafy(affiliate.waitingClaimAmount)}
            </span>
          </div>
        </div>
      </div>

      <div className="entry-exp ext">
        <i className="fas fa-info-circle"></i>
        <p>
          Your <span className="color-primary">earnings</span> are based on the
          amount deposited by your{" "}
          <span className="color-primary">affiliates</span>. You earn{" "}
          <span className="color-primary">
            {/* {affiliate.levelData.currentCut}% */}
            5%
          </span>{" "}
          of each deposit.
        </p>
      </div>
    </div>
  );
}

export { Overview };
