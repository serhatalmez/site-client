import { Trans } from "@lingui/react/macro";

import { Badge } from "@/components/ui/badge";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { BATTLE_BADGES } from "@/features/battles/constants";
import type {
  BadgeConfig,
  CaseBattleInterface,
} from "@/features/battles/types";

const BadgeTooltip = ({
  badge,
  battle,
}: {
  badge: BadgeConfig;
  battle: CaseBattleInterface;
}) => {
  const Icon = badge.icon;

  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger>
          <Badge variant={badge.variant} size="icon">
            <Icon className="size-2.5" />
          </Badge>
        </TooltipTrigger>
        <TooltipContent>
          {badge.customContent ? (
            badge.customContent(battle)
          ) : (
            <Trans id={badge.tooltipId}>{badge.tooltipDefault}</Trans>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

const BattleBadges = ({
  battle,
  className,
}: {
  battle: CaseBattleInterface;
  className: string;
}) => {
  return (
    <div className={className}>
      {BATTLE_BADGES.map(
        (badge) =>
          badge.condition(battle) && (
            <BadgeTooltip key={badge.key} badge={badge} battle={battle} />
          ),
      )}
    </div>
  );
};

export default BattleBadges;
