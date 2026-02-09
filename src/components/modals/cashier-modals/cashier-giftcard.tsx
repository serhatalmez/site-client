import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
interface GiftcardProps {
  gemCount: number;
  name: string;
  onClick: () => void;
  depositAmount: number;
}

const Giftcard = ({
  gemCount,
  name,
  onClick,
  depositAmount,
}: GiftcardProps) => {
  return (
    <div
      className="flex flex-col items-center gap-4 p-3 rounded-xl cursor-pointer bg-light-5 border border-light-3/50 w-full"
      style={{
        background: "linear-gradient(180deg, #303942 23.74%, #00834F 100%)",
      }}
      onClick={onClick}
    >
      <div className="flex items-center gap-3">
        <div className="relative flex items-center">
          {Array.from({ length: gemCount }).map((_, index) => (
            <Coin
              key={index}
              className={"size-[18px] text-primary left-1 animate-float"}
              style={{
                zIndex: index + 1,
                marginLeft: index === 0 ? 0 : -12,
              }}
            />
          ))}
        </div>
        <p className="text-xl font-semibold text-light-1">
          {depositAmount.toFixed(2)}
        </p>
      </div>
      <div className="flex items-center gap-2 w-full justify-center py-3 rounded-lg bg-green-5 text-dark-3 text-sm font-semibold">
        {name}
      </div>
    </div>
  );
};

export default Giftcard;
