import { Icons } from "@/constants/icons";

interface IChatRainProps {
  participants: number;
  prize: number;
}

const ChatRainMessage = ({ participants, prize }: IChatRainProps) => {
  return (
    <div className="my-1 flex w-full flex-col items-center gap-2 rounded-md border border-dashed border-gold-main bg-dark-0a bg-gold-stripe-rain p-2 py-4">
      <div className="flex flex-wrap gap-x-1 break-words px-2 font-medium text-white/50">
        <span>Rain completed!</span>
        <span className="text-white">{participants}</span>
        <span className="text-white">users</span>
        <span>joined</span>
        <span>and</span>
        <span>received</span>
        <span className="flex w-fit items-center gap-0.5 text-white">
          <Icons.Coin />
          {prize}
        </span>
        <span>total.</span>
      </div>
    </div>
  );
};

export { ChatRainMessage };
