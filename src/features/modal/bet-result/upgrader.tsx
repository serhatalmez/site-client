import { CoinDisplayer } from "@/components/coin-displayer";
import { BetResultModalData } from "@/components/modals/bet-result";
import XMarkFull from "@/icons/close.svg";
import Percentage from "@/icons/percentage.svg";
import Triangle from "@/icons/triangle.svg";

const Upgrader_Dummy_Data: BetResultModalData = {
  title: "Upgrader Opening Result",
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
          title: "Roll",
          icon: <Triangle className="text-green-5 size-3 rotate-180" />,
          content: "Under",
          type: "default",
        },
        {
          title: "Win Chance",
          icon: <Percentage className="text-[#727D96]" />,
          content: 24.55,
          type: "default",
        },
      ],
    },
    {
      rows: [
        {
          title: "Item",
          content: {
            item: [
              {
                name: "P2000 | Imperial Dragon (Field-Tested)",
                image:
                  "https://cdn.csgold.gg/items/p2000-imperial-dragon-field-tested.png",
                value: 4.1,
              },
            ],
          },
          type: "item",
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
          title: "Seed",
          content: "a1b2c3d4e5f6g7h8i9j0",
          type: "verify",
        },
      ],
    },
  ],
};

export { Upgrader_Dummy_Data };

