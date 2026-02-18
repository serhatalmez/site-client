import { ItemName } from "@/app/battles/components/item-name";
import { getCaseBySlug } from "@/features/battles/domain";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import XMarkFull from "@/icons/close.svg";
import Mines from "@/icons/mines.svg";
import Safe from "@/icons/safe.svg";
import Win from "@/icons/win.svg";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { CoinDisplayer } from "../coin-displayer";
import { Modal } from "../modal";
import { Button } from "../ui/button";

export interface BetResultRow {
  title: string;
  type: "default" | "item" | "cases" | "sports" | "single-case" | "verify";
  icon?: React.ReactNode;
  content?: string | React.ReactNode | BetResultRowContent;
}

export interface BetResultRowContent {
  cases?: {
    name: string;
    image: string;
    value: number;
    amount: number;
  }[];
  case?: {
    name: string;
    image: string;
    value: number;
    amount: number;
  };
  item?: {
    name: string;
    image: string;
    value: number;
  }[];
  sport?: {
    name: string;
    image: string;
    value: number;
  };
}

export interface BetResultItems {
  rows: BetResultRow[];
}

export interface BetResultModalData {
  title: string;
  time?: Date;
  data: BetResultItems[];
}

const BetResult = () => {
  const { isOpen, closeModal, data, openModal } = useModal(
    EModalType.BET_RESULT,
  );
  const resultData = data as BetResultModalData;

  const { openModal: openCaseModal } = useModal(EModalType.CASE_INSPECTOR);

  const handleCaseClick = async (caseData: BetResultRowContent["case"]) => {
    if (!caseData) return;
    const name = caseData.name.toLowerCase().replace(/\s+/g, "-");
    const caseDetails = (await getCaseBySlug(name)).data || null;
    if (caseDetails) {
      closeModal();
      openCaseModal({ content: caseDetails });
    }
  };

  if (!resultData) return null;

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
                <div
                  key={rowIndex}
                  className={cn("flex flex-col gap-2 w-full")}
                >
                  <p className="text-xs text-light-4 font-semibold">
                    {row.title}
                  </p>
                  <div
                    className={cn(
                      "flex items-center gap-2 p-3.5 pl-4 bg-dark-2 rounded-lg w-full h-full",
                      row.type === "verify" && "bg-transparent p-0",
                      row.type === "single-case" && "bg-transparent p-0",
                      row.type === "cases" && "pl-2",
                    )}
                  >
                    {row.icon}
                    {row.type === "default" && (
                      <div className="text-sm font-bold capitalize text-light-1">
                        {typeof row.content === "string" ||
                        typeof row.content === "number"
                          ? row.content
                          : row.content != null &&
                              typeof row.content === "object" &&
                              !("cases" in row.content) &&
                              !("item" in row.content) &&
                              !("sport" in row.content)
                            ? (row.content as React.ReactNode)
                            : null}
                      </div>
                    )}

                    {row.type === "verify" && (
                      <div className="flex items-center size-full rounded-lg gap-2">
                        <div className="text-sm font-medium text-light-4 size-full p-3.5 pl-4 rounded-lg bg-dark-2">
                          {typeof row.content === "string" ||
                          typeof row.content === "number"
                            ? row.content
                            : row.content != null &&
                                typeof row.content === "object" &&
                                !("cases" in row.content) &&
                                !("item" in row.content) &&
                                !("sport" in row.content)
                              ? (row.content as React.ReactNode)
                              : null}
                        </div>
                        <Button variant={"green"} className="h-11 px-6">
                          <Safe className="size-4" />
                          Verify
                        </Button>
                      </div>
                    )}

                    {row.type === "item" &&
                      row.content &&
                      typeof row.content === "object" &&
                      "item" in row.content && (
                        <div className="flex flex-col gap-2 w-full">
                          {row.content.item?.map((item, itemIndex) => (
                            <div
                              className="flex justify-between w-full items-center p-1"
                              key={itemIndex}
                            >
                              <div className="flex items-center gap-4">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  width={60}
                                  height={60}
                                />
                                <div className="flex flex-col">
                                  <ItemName
                                    breakLine
                                    name={item.name || ""}
                                    className="w-full items-start text-white gap-2"
                                    itemNameStyles="justify-start !text-light-4"
                                    skinNameStyles="px-0 text-left !text-light-2"
                                  />
                                </div>
                              </div>
                              <CoinDisplayer
                                amount={item.value}
                                className="text-green-5 pr-2"
                              />
                            </div>
                          ))}
                        </div>
                      )}

                    {row.type === "single-case" &&
                      row.content &&
                      typeof row.content === "object" &&
                      "case" in row.content && (
                        <div className="flex items-center w-full rounded-lg gap-2">
                          <div className="text-sm font-medium text-light-4 size-full p-2 pl-4 rounded-lg bg-dark-2">
                            <div className="flex items-center gap-4">
                              <Image
                                src={row.content.case?.image || ""}
                                alt={row.content.case?.name || ""}
                                width={40}
                                height={35}
                              />
                              <div className="flex items-center gap-2">
                                {row.content.case?.name && (
                                  <p className="text-sm font-semibold text-light-1">
                                    {row.content.case.name}
                                  </p>
                                )}
                                {row.content.case?.amount &&
                                  row.content.case?.amount > 1 && (
                                    <p className="text-xs font-medium text-light-4">
                                      x{row.content.case.amount}
                                    </p>
                                  )}
                              </div>
                            </div>
                          </div>
                          <Button
                            className="p-6"
                            onClick={() =>
                              handleCaseClick(
                                row.content &&
                                  typeof row.content === "object" &&
                                  "case" in row.content
                                  ? row.content.case
                                  : undefined,
                              )
                            }
                          >
                            View Case
                          </Button>
                        </div>
                      )}

                    {row.type === "cases" &&
                      row.content &&
                      typeof row.content === "object" &&
                      "cases" in row.content && (
                        <div className="flex gap-2 overflow-hidden">
                          {row.content.cases
                            ?.slice(0, 9)
                            .map((caseItem, caseIndex) => (
                              <div
                                className="flex justify-between items-center w-full"
                                key={caseIndex}
                              >
                                {caseIndex !== 8 ? (
                                  <div className="relative w-[56px] min-w-[56px] h-[35px] min-h-[35px]">
                                    <Image
                                      src={caseItem.image}
                                      alt={caseItem.name}
                                      fill
                                      className="scale-[1.5]"
                                    />
                                  </div>
                                ) : (
                                  <p className="text-light-4 text-xs">
                                    +{" "}
                                    {row.content &&
                                    typeof row.content === "object" &&
                                    "cases" in row.content
                                      ? (row.content.cases?.length ?? 0) - 9
                                      : 0}
                                  </p>
                                )}
                              </div>
                            ))}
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
