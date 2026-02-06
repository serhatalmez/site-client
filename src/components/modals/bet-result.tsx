import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Mines from "@/icons/mines.svg";
import Safe from "@/icons/safe.svg";
import Win from "@/icons/win.svg";
import XMarkFull from "@/icons/XmarkFull.svg";
import { cn } from "@/lib/utils";
import { CoinDisplayer } from "../coin-displayer";
import { Modal } from "../modal";
import { Button } from "../ui/button";
export interface BetResultRow {
  title: string;
  type: "default" | "item" | "cases" | "sports" | "single-case" | "verify";
  icon?: React.ReactNode;
  content?: string | React.ReactNode;
}

export interface BetResultItems {
  rows: BetResultRow[];
}

export interface BetResultModalData {
  title: string;
  time?: Date;
  data: BetResultItems[];
}

const Dummy_Data: BetResultModalData = {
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

const BetResult = () => {
  const { isOpen, closeModal, data, openModal } = useModal(
    EModalType.BET_RESULT,
  );
  const resultData = (data as BetResultModalData) || Dummy_Data;
  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      contentClassName="p-0"
      className="w-full md:w-[600px]"
    >
      <div className="flex w-full flex-col">
        <div className="flex justify-between items-center p-4 border-b border-light-5">
          <div className="flex items-center gap-2">
            <p className="font-semibold text-light-1">{resultData.title}</p>
            <p className="font-medium text-xs text-light-4">
              {resultData.time?.toLocaleString()}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-4 p-4">
          {resultData.data.map((item, index) => (
            <div key={index} className="flex w-full items-center gap-2">
              {item.rows.map((row, rowIndex) => (
                <div key={rowIndex} className="flex flex-col gap-2 w-full">
                  <p className="text-xs text-light-4 font-semibold">
                    {row.title}
                  </p>
                  <div
                    className={cn(
                      "flex items-center gap-2 p-3.5 pl-4 bg-dark-2 rounded-lg w-full h-full",
                      row.type === "verify" && "bg-transparent p-0",
                    )}
                  >
                    {row.icon}
                    {row.type === "default" && (
                      <div className="text-sm font-bold text-light-1">
                        {row.content}
                      </div>
                    )}

                    {row.type === "verify" && (
                      <div className="flex items-center size-full rounded-lg gap-2">
                        <div className="text-sm font-medium text-light-4 size-full p-3.5 pl-4 rounded-lg bg-dark-2">
                          {row.content}
                        </div>
                        <Button variant={"green"} className="h-11 px-6">
                          <Safe className="size-4" />
                          Verify
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </Modal>
  );
};

export default BetResult;
