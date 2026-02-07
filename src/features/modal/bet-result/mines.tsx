import { CoinDisplayer } from "@/components/coin-displayer";
import { BetResultModalData } from "@/components/modals/bet-result";
import Mines from "@/icons/mines.svg";
import Safe from "@/icons/safe.svg";
import Win from "@/icons/win.svg";
import XMarkFull from "@/icons/XmarkFull.svg";

const Mines_Dummy_Data: BetResultModalData = {
  title: "Mines Result",
  time: new Date("2026-02-06T08:54:35"),
  data: [
    {
      rows: [
        {
          title: "Bet Amount",
          content: <CoinDisplayer amount={50} />,
          type: "default",
        },
      ],
    },
    {
      rows: [
        {
          title: "Number of Mines",
          icon: <Mines className="text-red-2" />,
          content: "24 Mines",
          type: "default",
        },
      ],
    },
    {
      rows: [
        {
          title: "Payout",
          content: <CoinDisplayer className="text-green-5" amount={50} />,
          type: "default",
        },
        {
          title: "Multiplier",
          icon: <XMarkFull className="text-light-3 size-3" />,
          content: "1.85",
          type: "default",
        },
      ],
    },
    {
      rows: [
        {
          title: "Result",
          icon: <Win className="text-light-2 size-3.5" />,
          content: <p className="text-light-2">12.32</p>,
          type: "default",
        },
      ],
    },
    {
      rows: [
        {
          title: "Seed",
          content: "a1b2c3d4e5f6g7h8i9j0",
          type: "verify",
        },
      ],
    },
  ],
};

export { Mines_Dummy_Data };

