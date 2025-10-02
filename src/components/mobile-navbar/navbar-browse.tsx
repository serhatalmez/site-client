import { Trans } from "@lingui/react/macro";
import { Crisp } from "crisp-sdk-web";
import { ChevronDown, GiftIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { LevelArea } from "@/components/level-area";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import LeaderboardIcon from "@/icons/leaderboard.svg";
import LinkIcon from "@/icons/link.svg";
import RedeemCode from "@/icons/redeem.svg";
import Support from "@/icons/support.svg";
import Vault from "@/icons/vault.svg";
import { isBrowser } from "@/utils/is-browser";
import { XpToLevel } from "@/utils/xp-to-level";

import { EventCard } from "../main-sidebar/event-card";
import { RewardsDropDown } from "../rewards-dropdown";

const items = [
  {
    name: "Affiliates",
    icon: LinkIcon,
    href: "/affiliates",
    type: "href",
  },
  {
    name: "Leaderboard",
    icon: LeaderboardIcon,
    href: "/leaderboard",
    type: "href",
  },
  {
    name: "Vault",
    icon: Vault,
    type: "vault",
  },
  {
    name: "Redeem Code",
    icon: RedeemCode,
    type: "redeemCode",
  },
  {
    name: "Support",
    icon: Support,
    type: "support",
  },
];
const NavbarBrowse = () => {
  const router = useRouter();
  const { raffleEndDate, leaderboardEndDate } = useLeaderboardStore();
  const [eventsOpen, setEventsOpen] = useState(false);
  const redeemAffiliateModal = useModal(EModalType.REDEEM_AFFILIATE);
  const vaultModal = useModal(EModalType.VAULT);
  const [crispOpen, setCrispOpen] = useState(false);
  const [rewardsDropdownOpen, setRewardsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setRewardsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const { me } = useAppStore(
    useShallow((state) => {
      return {
        me: state.me,
      };
    }),
  );

  const handleCrispToggle = useCallback(() => {
    if (!isBrowser()) return;

    if (crispOpen) {
      Crisp.chat.hide();
      setCrispOpen(false);
    } else {
      Crisp.chat.show();
      Crisp.chat.open();
      setCrispOpen(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [crispOpen]);

  const handleClick = (href: string, type: string) => {
    if (type === "href") {
      router.push(href);
    } else if (type === "vault") {
      vaultModal.openModal();
    } else if (type === "redeemCode") {
      // redeemAffiliateModal.openModal();
      redeemAffiliateModal.openModal({
        type: "DEPOSIT",
      });
    } else if (type === "support") {
      handleCrispToggle();
    }
  };

  return (
    <div className="flex min-h-[500px] w-full flex-col items-center gap-6 p-6">
      <div className="flex w-full items-center gap-4 text-white">
        {me && (
          <div
            className="flex w-full cursor-pointer items-center gap-3"
            onClick={() => router.push("/profile")}
          >
            <Image
              src={me?.avatar}
              alt="avatar"
              width={48}
              height={48}
              className="size-10 rounded transition-all duration-300 group-data-[collapsible=icon]:size-10"
            />
            <div className="flex size-full flex-col justify-between">
              <div className="flex w-full items-center gap-2">
                <p className="max-w-[100px] truncate text-sm font-medium leading-5">
                  {me?.username}
                </p>
                <LevelArea
                  level={XpToLevel(me.xp)}
                  rank={me.currentLevel?.Tier}
                  role={me.role}
                  size="sm"
                  showLevel
                />
              </div>
              <div className="mb-0.5 mt-2 h-2 w-full rounded-full bg-dark-1">
                <div
                  className="h-full rounded-full bg-yellow-2"
                  style={{ width: `${me.levelProgress}%` }}
                />
              </div>
            </div>
          </div>
        )}
        <Button
          variant={eventsOpen ? "default" : "secondary"}
          className="px-4"
          onClick={() => {
            setEventsOpen(!eventsOpen);
          }}
        >
          Events
        </Button>
      </div>
      <div className="flex size-full flex-col items-start justify-center gap-1">
        {eventsOpen ? (
          <>
            <EventCard
              title={
                <Trans id="event_card.weekly_leaderboard">
                  Weekly Leaderboard
                </Trans>
              }
              description={
                <Trans id="event_card.weekly_leaderboard_description">
                  Bet and win to climb the leaderboard
                </Trans>
              }
              endDate={leaderboardEndDate}
              icon="/shared/event-coins.svg"
              color="#71E42A"
              route="/leaderboard"
              buttonVariant="green"
            />
            <EventCard
              title={<Trans id="event_card.weekly_raffle">Weekly Raffle</Trans>}
              description={
                <Trans id="event_card.weekly_raffle_description">
                  Bet and win tickets to the raffle
                </Trans>
              }
              endDate={raffleEndDate}
              icon="/shared/event-tickets.svg"
              color="#FF4D4D"
              route="/leaderboard"
              buttonVariant="red"
            />
          </>
        ) : (
          <>
            <div ref={dropdownRef} className="relative w-full overflow-visible">
              <Button
                onClick={() => setRewardsDropdownOpen(!rewardsDropdownOpen)}
                variant="ghost"
                className="flex h-auto w-full cursor-pointer items-center gap-3 rounded bg-dark-3 p-5"
              >
                <GiftIcon className="text-green-2" />
                <span className="font-semibold text-green-2 group-data-[collapsible=icon]:hidden">
                  <Trans id="navbar.button.rewards">Rewards</Trans>
                </span>
                <span className="flex-1" />
                <ChevronDown />
              </Button>

              <RewardsDropDown
                dropDownOpen={rewardsDropdownOpen}
                closeDropDown={() => setRewardsDropdownOpen(false)}
                className="absolute top-14"
              />
            </div>
            {items.map((game) => (
              <div
                key={game.name}
                className="flex w-full cursor-pointer items-center gap-3 rounded bg-dark-3 p-5"
                onClick={() => handleClick(game.href || "", game.type)}
              >
                <game.icon className="size-4 text-light-2" />
                <div className="text-sm font-semibold text-light-3">
                  {game.name}
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
};

export { NavbarBrowse };
