import { CoinDisplayer } from "@/components/coin-displayer";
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
          {trigger ?? <CoinDisplayer amount={points} customIcon={PointsIcon} />}
        </TooltipTrigger>
        <TooltipContent>
          <div className="flex flex-col gap-2 py-1">
            <CoinDisplayer amount={points} customIcon={PointsIcon} />
            <CoinDisplayer amount={wagered} />
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

export default PointDisplayer;
