import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";

const DisplayBalance = ({ balance }: { balance: number }) => {
  return (
    <div className="flex items-center gap-2 rounded-md border border-gray-lighter bg-gray-dark px-3 py-1.5 font-medium text-gold-main">
      <div className="flex items-center gap-1">
        <Icons.Coin className="size-4" />
        <span>{commafy(balance)}</span>
      </div>
    </div>
  );
};

export default DisplayBalance;
