import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import Coin from "@/icons/coin.svg";
import PointsIcon from "@/icons/points.svg";
import { commafy } from "@/utils/commafy";

const PointDisplayer = ({
  points,
  wagered,
  trigger,
}: {
  points: number;
  wagered: number;
  trigger?: React.ReactNode;
}) => {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger>
          {trigger ?? (
            <div>
              <div className="flex items-center gap-1.5 text-light-1">
                <PointsIcon className="text-themeC-2 size-4" />
                <span className="text-sm font-semibold leading-tight">
                  {commafy(points)}
                </span>
              </div>
            </div>
          )}
        </TooltipTrigger>
        <TooltipContent>
          <div className="flex flex-col gap-2 py-1">
            <div className="flex items-center gap-1.5 ">
              <PointsIcon className="size-4 text-light-3" />

              <span className="text-sm font-semibold text-light-1">
                {commafy(points)}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Coin className="size-4" />

              <span className="text-sm font-semibold  text-light-1">
                {commafy(wagered)}
              </span>
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default PointDisplayer;
