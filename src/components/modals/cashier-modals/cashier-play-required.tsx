import DashedWarningBox from "@/components/ui/dashed-warning-box";
import Coin from "@/icons/coin.svg";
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
            <Coin className="size-3.5" />
            <span className="text-sm font-bold text-light-1">
              {commafy(wagered)}
            </span>
          </div>
          <span className="font-semibold text-light-3">/</span>
          <div className="flex items-center gap-1.5">
            <Coin className="size-3.5" />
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
      <DashedWarningBox
        message={
          <div className="text-[10px] leading-3">
            To prevent abuse, you must play your deposit’s value in totality
            before you are able to withdraw. For example if you deposit 50 coins
            you must play through with 50 coins before withdraws are available.
            For any questions contact support. Some games have extra conditions
            due to lower house edge: spin requires 2x or better play through
            before withdraw.
          </div>
        }
      />
    </div>
  );
};

export default PlayRequired;
