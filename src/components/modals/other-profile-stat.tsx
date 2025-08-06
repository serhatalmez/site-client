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
    <div className="flex w-full justify-between gap-3 rounded bg-dark-1 px-4 py-3">
      <div className="flex flex-col gap-2">
        <div className="text-xs font-medium text-light-4">{title}</div>
        {isHidden ? (
          <div className="flex items-center gap-1">
            <Hidden className="size-5 text-light-2" />
            <div className="text-lg font-semibold text-light-3">
              <Trans id="profile.modal.stats.hidden">Hidden</Trans>
            </div>
          </div>
        ) : (
          <div className="text-lg font-semibold text-light-3">{value}</div>
        )}
      </div>
    </div>
  );
}

export default OtherProfileStat;
