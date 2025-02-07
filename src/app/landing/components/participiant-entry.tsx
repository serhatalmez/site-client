import DisplayUser from "@/components/display-user";
import { Icons } from "@/constants/icons";
import type { IParticipant } from "@/contexts/LeaderBoardContext/types";
import { commafy } from "@/utils/commafy";
import { getPrizeForPosition } from "@/utils/get-prize-for-position";

interface ParticipantEntryProps {
  index: number;
  item: IParticipant;
}

const ParticipantEntry = ({ index, item }: ParticipantEntryProps) => {
  const numSuffix = (number: number) => {
    // Convert the number to a string to easily check the last digits
    const numStr = number.toString();
    const lastDigit = numStr.slice(-1);
    const lastTwoDigits = numStr.slice(-2);

    if (
      lastTwoDigits === "11" ||
      lastTwoDigits === "12" ||
      lastTwoDigits === "13"
    ) {
      return `${number}th`;
    } else {
      switch (lastDigit) {
        case "1":
          return `${number}st`;
        case "2":
          return `${number}nd`;
        case "3":
          return `${number}rd`;
        default:
          return `${number}th`;
      }
    }
  };
  return (
    <div
      key={index}
      className="mb-4 flex w-full items-center justify-between gap-6 overflow-hidden rounded-md bg-gray-secondary p-4 font-medium text-white shadow-lb-entries max-md:gap-0"
    >
      <div className="w-1/4 max-md:w-[10px]">
        <div className="text-foreground">{numSuffix(index + 1)}</div>
      </div>
      <div className="max-md:1/2 flex w-3/4 overflow-x-auto">
        <DisplayUser
          user={{
            displayName: item.displayName,
            avatar: item.avatar,
            currentLevel: {
              Level: 5,
              Tier: "Gladiator",
            },
          }}
        />
      </div>
      <div className="max-md:1/3 flex w-1/4 items-center gap-2">
        <Icons.Coin className="size-4 max-md:hidden" />
        <div>{commafy(parseInt(item.totalAmount.toString()))}</div>
      </div>
      <div className="w-1/4 text-right max-md:hidden">
        <div className="flex items-center justify-end gap-2 text-sm">
          <Icons.Coin />
          {getPrizeForPosition(1000, index)}
        </div>
      </div>
    </div>
  );
};

export default ParticipantEntry;
