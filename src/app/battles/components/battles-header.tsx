"use client";

import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { SORT_OPTIONS } from "@/features/battles/constants";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

type SortOption = keyof typeof SORT_OPTIONS;

enum BattleTab {
  ACTIVE = 0,
  HISTORY = 1,
}

const BattlesHeader = ({
  totalBattles,
  currentSort,
  setCurrentSort,
  battlesLoading,
  refetchBattles,
  onTabChange,
  currentIndex = 0,
}: {
  totalBattles: number;
  currentSort: SortOption;
  battlesLoading: boolean;
  refetchBattles: () => void;
  setCurrentSort: (sort: SortOption) => void;
  onTabChange?: (tabIndex: number) => void;
  currentIndex?: number;
}) => {
  const router = useRouter();
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const SortIcon = SORT_OPTIONS[currentSort].icon;

  const handleTabChange = (index: number) => {
    if (onTabChange) {
      onTabChange(index);
    }
  };

  return (
    <div className="flex size-full justify-between rounded  p-4 max-md:flex-col max-md:gap-3 md:items-center">
      <div className="left relative z-10 flex items-center gap-4">
        {me && (
          <Tabs
            tabs={[
              {
                name: "Battles",
                content: <></>,
              },
              {
                name: "History",
                content: <></>,
              },
            ]}
            defaultIndex={BattleTab.ACTIVE}
            currentIndex={currentIndex}
            onTabChange={handleTabChange}
            showContent={false}
          />
        )}

        <div className="flex items-center gap-2 font-medium text-foreground">
          <span className="gap-2 font-normal text-foreground">
            {currentIndex === BattleTab.ACTIVE && (
              <>
                Active Battles{" "}
                <span className="text-[#F0F2F5]">{totalBattles}</span>
              </>
            )}
          </span>
        </div>
        <div className="ml-auto flex gap-2 md:hidden">
          <Button
            size={"sm-icon"}
            className="z-0"
            variant={"secondary"}
            loading={battlesLoading}
            onClick={() => refetchBattles()}
          >
            <Icons.Refresh className="size-4" />
          </Button>
          <Select
            value={currentSort}
            onValueChange={(value) => setCurrentSort(value as SortOption)}
          >
            <SelectTrigger
              size="sm-icon"
              variant="secondary"
              icon={<SortIcon className="size-5" />}
            />

            <SelectContent>
              {Object.entries(SORT_OPTIONS).map(([key, { name }]) => (
                <SelectItem key={key} value={key}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button
            variant="secondary"
            size="sm-icon"
            onClick={() => openInfoModal({ type: "BATTLES" })}
          >
            <Icons.Info />
          </Button>
        </div>
      </div>

      <div className="flex gap-2 max-md:w-full">
        <div className="flex gap-2 max-md:w-full">
          <Select
            value={currentSort}
            onValueChange={(value) => setCurrentSort(value as SortOption)}
          >
            <SelectTrigger
              size="sm-icon"
              wrapperClassName="max-md:hidden"
              variant="secondary"
              icon={<SortIcon className="size-5" />}
            />

            <SelectContent>
              {Object.entries(SORT_OPTIONS).map(([key, { name }]) => (
                <SelectItem key={key} value={key}>
                  {name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            size={"sm-icon"}
            className="max-md:hidden"
            variant={"secondary"}
            loading={battlesLoading}
            onClick={() => refetchBattles()}
          >
            <Icons.Refresh className="size-4" />
          </Button>
          <div className="hidden gap-2 md:flex">
            <Button
              variant="secondary"
              size="sm-icon"
              onClick={() => openInfoModal({ type: "BATTLES" })}
            >
              <Icons.Info />
            </Button>
          </div>
          <Button
            variant={"default"}
            size={"sm"}
            onClick={() => router.push("/battles/create")}
            className="w-full md:w-36"
          >
            Create Battle
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BattlesHeader;
