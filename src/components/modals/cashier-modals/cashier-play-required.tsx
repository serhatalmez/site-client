import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";

interface PlayRequiredProps {
  wagered: number;
  wagerToWithdraw: number;
}

const PlayRequired = ({ wagered, wagerToWithdraw }: PlayRequiredProps) => {
  return (
    <div className="flex flex-col gap-4">
      <div className="text-xl font-semibold text-light-2">Play Required</div>
      <div className="text-light-3">
        We require you to play this amount one time before withdrawing to
        prevent abuse. For example if you deposit 50 gold you must play through
        with 50 gold before withdraws are available. For any questions please
        contact support.
      </div>
      <div className="flex flex-col gap-1.5 text-white">
        <div className="flex items-center gap-2 text-left">
          <div className="flex items-center gap-1.5">
            <Coin className="size-4" />
            <span>{commafy(wagered)}</span>
          </div>
          <span>/</span>
          <div className="flex items-center gap-1.5">
            <Coin className="size-4" />
            <span>{commafy(wagerToWithdraw)}</span>
          </div>
        </div>
        <div className="h-2 w-full rounded bg-dark-1">
          <div
            className="h-full rounded-md bg-primary"
            style={{
              width: `${(wagered / wagerToWithdraw) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

export default PlayRequired;
