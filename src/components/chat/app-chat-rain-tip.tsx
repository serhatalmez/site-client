import { Icons } from "@/constants/icons";
import type { IMinUser } from "@/features/user/types";

interface IChatRainTipProps {
  user: IMinUser;
  prize: number;
}

const ChatRainTipMessage = ({ user, prize }: IChatRainTipProps) => {
  return (
    <div className="my-1 flex w-full flex-col items-center gap-2 rounded-md bg-gray-secondary bg-gold-stripe-rain p-2 py-4">
      <div className="flex flex-wrap gap-x-1 break-words px-2 font-medium text-white/50">
        <span className="text-white">{user.displayName}</span>
        <span>tipped rain with</span>
        <span className="flex w-fit items-center gap-0.5 text-white">
          <Icons.Coin />
          {prize}
        </span>
      </div>
    </div>
  );
};

export { ChatRainTipMessage };
