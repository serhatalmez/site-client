import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { IBattleUser } from "@/features/battles/types";
import { commafy } from "@/utils/commafy";

interface PreparingStateProps {
  user?: IBattleUser;
  isSelf?: boolean;
  joinPrice?: number;
}

const PreparingState: React.FC<PreparingStateProps> = ({
  user,
  isSelf,
  joinPrice,
}) => {
  return (
    <div className="absolute z-20 max-md:scale-75">
      {user ? (
        <p className="text-xl font-semibold uppercase text-deposit-green/80">
          Ready
        </p>
      ) : (
        <div className="flex flex-col items-center justify-center gap-4">
          {!isSelf && (
            <span className="flex items-center justify-center gap-2 font-semibold text-primary">
              <Icons.Coin />
              <span>{commafy(joinPrice)}</span>
            </span>
          )}

          <Button
            // onClick={onJoinOrCallBots}
            className="w-[96px] font-semibold uppercase"
            // loading={joinLoading}
          >
            {isSelf ? "Call bot" : "Join"}
          </Button>
        </div>
      )}
    </div>
  );
};

export default PreparingState;
