"use client";
import Image from "next/image";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";
import { settings } from "@/utils/settings";
import { useCoinflipStore } from "@/features/coinflip/store";

const Header = () => {
  const { isSiteLoading, me } = useAppStore(
    useShallow((state) => ({
      isSiteLoading: state.isSiteLoading,
      me: state.me,
    })),
  );

  const coinflipCreateModal = useModal(EModalType.COINFLIP_CREATE);
  const coinflipInfoModal = useModal(EModalType.INFO_MODAL);

  const { activeCoinflips } = useCoinflipStore();

  return (
    <div>
      <div className="relative z-0 flex items-center justify-between max-[510px]:flex-col  max-[510px]:gap-4">
        <div className="relative flex flex-1 items-stretch justify-start gap-10 max-[510px]:w-full max-[510px]:justify-between">
          <div className="relative flex flex-col items-start justify-between">
            <div className="whitespace-nowrap text-white opacity-80">
              Total Amount
            </div>
            <div className="flex items-center">
              <Icons.Coin className="size-5" />
              <div className="ml-2 text-lg font-bold text-gold-main">
                {commafy(
                  activeCoinflips.reduce(
                    (sum, current) => (sum += current.joinCost),
                    0,
                  ),
                )}
              </div>
            </div>
            <div className="text-white whitespace-nowrap opacity-80">
              Total Amount
            </div>
          </div>
          <div className="relative flex flex-col items-start justify-between">
            <div className="whitespace-nowrap text-white opacity-80">Games</div>
            <div className="text-lg font-bold text-white">
              {activeCoinflips.length}
            </div>
            <div className="text-white whitespace-nowrap opacity-80">Games</div>
          </div>
          <div className="relative flex flex-col items-start justify-between">
            <div className="whitespace-nowrap text-white opacity-80">
              Joinable
            </div>
            <div className="text-lg font-bold text-white">
              {
                activeCoinflips.filter((coinflip) => coinflip.users.length < 2)
                  .length
              }
            </div>
            <div className="text-white whitespace-nowrap opacity-80">
              Joinable
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between gap-2 max-[510px]:w-full">
          <Button
            variant="secondary"
            size="icon"
            onClick={() => coinflipInfoModal.openModal({ type: "COINFLIP" })}
          >
            <Icons.Info />
          </Button>
          <Button
            variant={isSiteLoading ? "skeleton" : "default"}
            onClick={coinflipCreateModal.openModal}
            className="w-32"
            {...(!me && { disabled: true })}
          >
            Create Coinflip
            {settings.eventMode === "xmas" && (
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/create_battle_snow.webp"
                alt="snow"
                width={40}
                height={50}
                className="absolute z-50 pointer-events-none -bottom-3 -right-2"
              />
            )}
          </Button>
        </div>
      </div>

      <div className="mt-8 h-px w-full rounded-[4px] bg-gradient-to-r from-gray-light to-transparent"></div>
    </div>
  );
};

export { Header };
