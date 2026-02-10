import { Trans } from "@lingui/react/macro";
import React from "react";

import Hidden from "@/icons/hidden.svg";

function OtherProfileStat({
  title,
  isHidden,
  value = -1,
}: {
  title: string | React.ReactNode;
  isHidden: boolean;
  value?: number;
}) {
  return (
    <div className="flex flex-col items-center justify-center w-full gap-3 rounded-lg bg-dark-2 px-4 py-3">
      <div className="text-xs font-medium text-light-3">{title}</div>
      {isHidden ? (
        <div className="flex items-center gap-1">
          <Hidden className="size-5 text-light-1" />
          <div className="text-lg font-semibold text-light-1">
            <Trans id="profile.modal.stats.hidden">Hidden</Trans>
          </div>
        </div>
      ) : (
        <div className="text-lg font-semibold text-light-1">{value}</div>
      )}
    </div>
  );
}

export default OtherProfileStat;
