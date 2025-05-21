import Coin from "@/icons/coin.svg";
import Info from "@/icons/info_filled.svg";
import { commafy } from "@/utils/commafy";
interface PlayRequiredProps {
  wagered: number;
  wagerToWithdraw: number;
}

const PlayRequired = ({ wagered, wagerToWithdraw }: PlayRequiredProps) => {
  return (
    <div className="flex flex-col gap-6">
      <div className="text-sm font-semibold text-light-3">Play Required</div>
      <div className="flex flex-col gap-1.5 text-white">
        <div className="flex items-center gap-2 text-left">
          <div className="flex items-center gap-1.5">
            <Coin className="size-3" />
            <span className="text-sm font-bold text-light-1">
              {commafy(wagered)}
            </span>
          </div>
          <span className="font-semibold text-light-3">/</span>
          <div className="flex items-center gap-1.5">
            <Coin className="size-3" />
            <span className="text-sm font-bold text-light-1">
              {commafy(wagerToWithdraw)}
            </span>
          </div>
        </div>
      </div>
      <div className="h-1.5 w-full rounded bg-light-5">
        <div
          className="h-full rounded bg-yellow-3"
          style={{
            width: `${(wagered / wagerToWithdraw) * 100}%`,
          }}
        />
      </div>
      <div className="flex items-center gap-3 rounded-lg border-2 border-dashed border-light-5 bg-dark-1 p-4 text-light-4">
        <Info className="size-8" />
        <span className="text-sm font-semibold">
          To prevent abuse, you must play your deposit’s value in totality
          before you are able to withdraw. For example if you deposit 50 coins
          you must play through with 50 coins before withdraws are available.
          For any questions contact support.
        </span>
      </div>
    </div>
  );
};

export default PlayRequired;
