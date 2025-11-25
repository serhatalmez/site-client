"use client";

import { Trans } from "@lingui/react/macro";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useAppStore } from "@/features/app/store";
import type { EBattlePlayerMode } from "@/features/battles/constants";
import { BATTLE_GAMEMODES, EBattleMode } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
import { EUserRoles } from "@/features/user/types";
import BattleCursed from "@/icons/battle_cursed.svg";
import Clover from "@/icons/clover.svg";
import DiscountIcon from "@/icons/discount.svg";
import InfoFilled from "@/icons/info_filled.svg";
import PortionIcon from "@/icons/portion.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";

import CreateBattleGamemodeItem from "./cb-gamemode-item";
import CreateBattleFormItem from "./create-battle-form-item";
import CreateBattleFormItemWPercentage from "./create-battle-form-item-w-percentage";
export function CreateBattleForm() {
  const {
    selectedCases,
    selectedVersus,
    selectedMode,
    isPrivate,
    isGoldenSpin,
    isFastSpin,
    isFunded,
    isCrazy,
    isDiscounted,
    discountPercentage,
    fundedPercentage,
  } = useBattlesStore(
    useShallow((state) => ({
      selectedCases: state.selectedCases,
      selectedVersus: state.selectedVersus,
      selectedMode: state.selectedMode,
      isPrivate: state.isPrivate,
      isGoldenSpin: state.isGoldenSpin,
      isFastSpin: state.isFastSpin,
      isCrazy: state.isCrazy,
      isDiscounted: state.isDiscounted,
      isFunded: state.isFunded,
      discountPercentage: state.discountPercentage,
      fundedPercentage: state.fundedPercentage,
    })),
  );

  const [selectedGamePlayerMode, setSelectedGamePlayerMode] = useState<
    EBattleMode.NORMAL | EBattleMode.GROUP | EBattleMode.TEAM
  >(EBattleMode.NORMAL);

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );
  const totalCost = selectedCases.reduce(
    (acc, curr) =>
      acc + (curr.amount && curr.price ? curr.price * curr.amount : curr.price),
    0,
  );
  return (
    <div className="flex h-auto w-full flex-col items-center gap-6">
      <div className="flex w-full flex-col gap-4">
        <div className="font-medium text-light-2">
          <Trans id="battle.create.gamemode">Gamemode</Trans>
        </div>
        <div className="flex w-full flex-col items-center gap-3 md:flex-row">
          {BATTLE_GAMEMODES.map((mode, index) => (
            <CreateBattleGamemodeItem
              key={index}
              itemType={mode.type}
              itemTitleId={mode.titleId}
              itemTitleDefault={mode.titleDefault}
              itemDescriptionId={mode.descriptionId}
              itemDescriptionDefault={mode.descriptionDefault}
              itemGamemode={mode.gamemode}
              itemIcon={mode.icon}
              selectedMode={selectedMode}
              selectedVersus={selectedVersus}
              data={mode.data}
              isCrazy={isCrazy}
              onSelect={(value, playerMode) => {
                setSelectedGamePlayerMode(
                  value as
                    | EBattleMode.NORMAL
                    | EBattleMode.GROUP
                    | EBattleMode.TEAM,
                );
                const isSpecialMode =
                  selectedMode === EBattleMode.JACKPOT ||
                  selectedMode === EBattleMode.TERMINAL;

                useBattlesStore.setState({
                  ...(!isSpecialMode && { selectedMode: value as EBattleMode }),
                  selectedVersus: playerMode as EBattlePlayerMode,
                });
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full flex-row justify-between gap-3 max-md:flex-col">
          <div className="font-medium text-light-2">
            <Trans id="battle.options">Battle Options</Trans>
          </div>
          <div className="flex flex-row gap-4">
            <div className="flex flex-row items-center gap-2">
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger>
                    <InfoFilled className="size-5 text-light-2" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      <Trans id="battle.options.premium.highlight">
                        Toggle to highlight premium items during case openings.
                      </Trans>
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Label className="text-sm font-semibold text-light-2">
                <Trans id="battle.options.golden.spin">Golden Spin</Trans>
              </Label>
              <Switch
                checked={isGoldenSpin}
                onCheckedChange={() => {
                  useBattlesStore.setState({ isGoldenSpin: !isGoldenSpin });
                }}
                size={"sm"}
              />
            </div>
            <div className="flex flex-row items-center gap-2">
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger>
                    <InfoFilled className="size-5 text-light-2" />
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      <Trans id="battle.options.fast.spin.1">
                        Toggle to speed up the battle.
                      </Trans>
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Label className="text-sm font-semibold text-light-2">
                <Trans id="battle.options.fast.spin.2">Fast Spin</Trans>
              </Label>
              <Switch
                checked={isFastSpin}
                onCheckedChange={() => {
                  useBattlesStore.setState({ isFastSpin: !isFastSpin });
                }}
                size={"sm"}
              />
            </div>

            {/* OLD Funded mode switch */}
            {/* {me?.role == EUserRoles.YOUTUBER && (
              <div className="flex flex-row items-center gap-2">
                <Label className="text-sm">Funded Battle</Label>
                <Switch
                  checked={isFunded}
                  onCheckedChange={() => {
                    useBattlesStore.setState({ isFunded: !isFunded });
                  }}
                  size={"sm"}
                />
              </div>
            )} */}
          </div>
        </div>

        <div className="grid h-fit w-full grid-cols-1 items-center gap-3 md:grid-cols-2 2xl:grid-cols-4">
          <CreateBattleFormItem
            title={
              <Trans id="battle.options.private.mode.title">
                Private Battle
              </Trans>
            }
            description={
              <Trans id="battle.options.private.mode">
                Only people with the battle will be able to join.
              </Trans>
            }
            state={isPrivate}
            hoverBg="bg-[#29181D]"
            hoverBorder="border-[#5D292B]"
            hoverText="text-[#FF7676]"
            Icon={TierLocked}
            setState={() => useBattlesStore.setState({ isPrivate: !isPrivate })}
          />
          <CreateBattleFormItem
            title={
              <Trans id="battle.options.cursed.mode.title">Cursed Mode</Trans>
            }
            description={
              <Trans id="battle.options.cursed.mode">
                Whoever has the least coins dropped will win the battle.
              </Trans>
            }
            state={isCrazy}
            hoverBg="bg-[#232034]"
            hoverBorder="border-[#473C68]"
            hoverText="text-[#9C7BFF]"
            Icon={BattleCursed}
            disabled={selectedMode === EBattleMode.GROUP}
            setState={() => {
              if (selectedMode !== EBattleMode.GROUP) {
                useBattlesStore.setState({
                  isCrazy: !isCrazy,
                });
              }
            }}
          />
          <CreateBattleFormItem
            title={
              <Trans id="battle.options.terminal.mode.title">
                Terminal Mode
              </Trans>
            }
            description={
              <Trans id="battle.options.terminal.mode">
                Whoever wins the last round wins the entire battle.
              </Trans>
            }
            state={selectedMode === EBattleMode.TERMINAL}
            hoverBg="bg-[#292418]"
            hoverBorder="border-[#614A11]"
            hoverText="text-[#E4A50C]"
            Icon={Warning}
            disabled={selectedMode === EBattleMode.GROUP}
            setState={() => {
              if (selectedMode !== EBattleMode.GROUP) {
                useBattlesStore.setState({
                  selectedMode:
                    selectedMode === EBattleMode.TERMINAL
                      ? selectedGamePlayerMode
                      : EBattleMode.TERMINAL,
                });
              }
            }}
          />

          <CreateBattleFormItem
            title={
              <Trans id="battle.options.jackpot.mode.title">Jackpot Mode</Trans>
            }
            description={
              <Trans id="battle.options.jackpot.mode">
                Compete for the jackpot prize pool.
              </Trans>
            }
            state={selectedMode === EBattleMode.JACKPOT}
            hoverBg="bg-[#1E302B]"
            hoverBorder="border-[#21482C]"
            hoverText="text-[#58F67B]"
            Icon={Clover}
            disabled={selectedMode === EBattleMode.GROUP}
            setState={() => {
              if (selectedMode !== EBattleMode.GROUP) {
                useBattlesStore.setState({
                  selectedMode:
                    selectedMode === EBattleMode.JACKPOT
                      ? selectedGamePlayerMode
                      : EBattleMode.JACKPOT,
                });
              }
            }}
          />
          <CreateBattleFormItemWPercentage
            title={<Trans id="battle.options.discount.title">Discount</Trans>}
            description={
              <Trans id="battle.options.discount.description">
                Higher prizes, less cost
              </Trans>
            }
            state={isDiscounted}
            glowColor="bg-[#47A6FF]"
            textColor="text-[#47A6FF]"
            Icon={DiscountIcon}
            minPercentage={0.2}
            maxPercentage={0.8}
            disabled={false}
            setState={() => {
              useBattlesStore.setState({
                isDiscounted: !isDiscounted,
              });
              useBattlesStore.setState({
                discountPercentage: isDiscounted ? 0 : 0.2,
              });
            }}
            percentage={discountPercentage}
            setPercentage={(value) => {
              useBattlesStore.setState({ discountPercentage: value });
            }}
          />
          {(me?.role == EUserRoles.YOUTUBER ||
            me?.role == EUserRoles.ADMINISTRATOR ||
            me?.role == EUserRoles.OWNER) && (
            <CreateBattleFormItemWPercentage
              title={
                <Trans id="battle.options.sponsored.title">Sponsored</Trans>
              }
              description={
                <Trans id="battle.options.sponsored.description">
                  Sponsor partially or fully the battle for other players
                </Trans>
              }
              state={isFunded}
              isFunded={true}
              glowColor="bg-[#FF8433]"
              textColor="text-[#FF8433]"
              Icon={PortionIcon}
              minPercentage={0.2}
              maxPercentage={1.0}
              selectedVersus={selectedVersus}
              currentPrice={totalCost}
              discountData={{
                isDiscounted,
                discountPercentage,
              }}
              setState={() => {
                useBattlesStore.setState({
                  isFunded: !isFunded,
                });
                useBattlesStore.setState({ fundedPercentage: 0.2 });
              }}
              percentage={fundedPercentage}
              setPercentage={(value) => {
                useBattlesStore.setState({ fundedPercentage: value });
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
