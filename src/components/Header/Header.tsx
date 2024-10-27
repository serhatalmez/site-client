"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

import { useAppContext } from "@/contexts/AppContext/AppContext";
import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

import { Button } from "@/components/Button";

import { games } from "@/constants/games";
import { IGame } from "@/types/games";

import { commafy } from "@/utils/commafy";

import "@/components/Header/Header.scss";
import { FaPlus } from "react-icons/fa";

const Header = () => {
  const [showTopMenu, setShowTopMenu] = useState(false);
  const { me, showSidebar, setShowSidebar } = useAppContext();
  const { toggleModal } = useModalContext();

  const router = useRouter();
  const pathname = usePathname();

  const toggleMenu = () => {
    setShowTopMenu(!showTopMenu);
  };

  const toggleSidebar = () => {
    setShowSidebar(!showSidebar);
  };

  const activeGame = games.find((game) =>
    game.routes.includes(pathname.toLowerCase())
  )?.name;

  const onSelectGame = (game: IGame) => {
    router.push(game.routes[0]);
  };

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  return (
    <header className={`header ${showTopMenu ? "show" : ""}`}>
      <div className="mobile-only">
        <div className="logo">
          <Image
            src="/assets/logo-mobile.svg"
            alt="Logo"
            width={100}
            height={50}
            onClick={() => router.push("/")}
          />
        </div>
        {me && (
          <div className="balance">
            <Image
              src="/assets/img/app/chips.svg"
              alt="Chips"
              width={16}
              height={16}
            />
            <span
              className="gradient-primary"
              style={{
                fontSize: me.wallet?.balance > 1000000 ? "13px" : "16px",
              }}
            >
              {commafy(me.wallet?.balance)}
            </span>
            <div className="header-plus-button"
              onClick={() => {
                toggleModal(EModalType.CASHIER, "open", { type: "DEPOSIT" });
              }}
            >
              <FaPlus size={20} />
            </div>
          </div>
        )}
        <div className="flex">
          <svg
            onClick={toggleMenu}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
          >
            <path d="M0 96C0 78.33 14.33 64 32 64H416C433.7 64 448 78.33 448 96C448 113.7 433.7 128 416 128H32C14.33 128 0 113.7 0 96zM0 256C0 238.3 14.33 224 32 224H416C433.7 224 448 238.3 448 256C448 273.7 433.7 288 416 288H32C14.33 288 0 273.7 0 256zM416 448H32C14.33 448 0 433.7 0 416C0 398.3 14.33 384 32 384H416C433.7 384 448 398.3 448 416C448 433.7 433.7 448 416 448z" />
          </svg>
          {/* <svg
            onClick={toggleSidebar}
            stroke="currentColor"
            fill="currentColor"
            strokeWidth="0"
            viewBox="0 0 512 512"
            height="30px"
            width="30px"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M425.9 170.4H204.3c-21 0-38.1 17.1-38.1 38.1v154.3c0 21 17.1 38 38.1 38h126.8c2.8 0 5.6 1.2 7.6 3.2l63 58.1c3.5 3.4 9.3 2 9.3-2.9v-50.6c0-6 3.8-7.9 9.8-7.9h1c21 0 42.1-16.9 42.1-38V208.5c.1-21.1-17-38.1-38-38.1z" />
            <path d="M174.4 145.9h177.4V80.6c0-18-14.6-32.6-32.6-32.6H80.6C62.6 48 48 62.6 48 80.6v165.2c0 18 14.6 32.6 32.6 32.6h61.1v-99.9c.1-18 14.7-32.6 32.7-32.6z" />
          </svg> */}
        </div>
      </div>

      <div className="overlay" onClick={() => setShowTopMenu(false)}></div>

      <div className="header-container">
        <div className="logo-mobile">
          {/* <Image
            src="/assets/logo-mobile.svg"
            alt="Logo"
            className="logo"
            width={100}
            height={50}
          /> */}
          <svg
            onClick={toggleMenu}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
          >
            <path d="M0 96C0 78.33 14.33 64 32 64H416C433.7 64 448 78.33 448 96C448 113.7 433.7 128 416 128H32C14.33 128 0 113.7 0 96zM0 256C0 238.3 14.33 224 32 224H416C433.7 224 448 238.3 448 256C448 273.7 433.7 288 416 288H32C14.33 288 0 273.7 0 256zM416 448H32C14.33 448 0 433.7 0 416C0 398.3 14.33 384 32 384H416C433.7 384 448 398.3 448 416C448 433.7 433.7 448 416 448z" />
          </svg>
        </div>

        <div className="bottom-area">
          <ul className="nav">
            <Link href="/affiliates">
              <li onClick={() => setShowTopMenu(false)}>AFFILIATES</li>
            </Link>
            <Link href="/rewards">
              <li onClick={() => setShowTopMenu(false)}>REWARDS</li>
            </Link>
            <a
              onClick={() => {
                toggleModal(EModalType.REDEEM_AFFILIATE, "open");
              }}
            >
              <li className="color-green">REDEEM CODE</li>
            </a>
            <Link href="/leaderboard">
              <li onClick={() => setShowTopMenu(false)}>LEADERBOARD</li>
            </Link>
          </ul>
          <ul className="nav">
            <Link href="/tos">
              <li onClick={() => setShowTopMenu(false)}>TOS</li>
            </Link>
            <Link href="/privacy-policy">
              <li onClick={() => setShowTopMenu(false)}>PRIVACY POLICY</li>
            </Link>
            <Link href="/faq">
              <li onClick={() => setShowTopMenu(false)}>FAQ</li>
            </Link>
            <Link href="/provably-fair">
              <li onClick={() => setShowTopMenu(false)}>PROVABLY FAIR</li>
            </Link>
            <a onClick={() => navigateTo("https://discord.gg/wdkQZ5EkaG")}>
              <li>SUPPORT</li>
            </a>
          </ul>
        </div>

        <div className="top-area">
          <div className="gamemodes">
            {games.map((game, index) => (
              <div
                key={`gamemode-${index}`}
                className={`gamemode ${activeGame === game.name ? "gamemode-active" : ""
                  }`}
                onClick={() => {
                  onSelectGame(game);
                  setShowTopMenu(false);
                }}
              >
                <div
                  className="glow"
                  style={{
                    opacity: activeGame === game.name ? 1 : 0,
                  }}
                ></div>

                <div className="gamemode-icon">
                  <game.icon />
                </div>
                <span>{game.name}</span>
              </div>
            ))}
          </div>

          <div className="cashier-area">
            <div className="cashier-holder">
              <Button
                type="primary"
                size="medium"
                onClick={() => {
                  toggleModal(EModalType.CASHIER, "open", { type: "DEPOSIT" });
                }}
              >
                <Image
                  src="/assets/img/app/header/deposit-arrow.svg"
                  alt="Deposit"
                  width={20}
                  height={20}
                />
                <span style={{ letterSpacing: "2px" }} className="hide-extra">
                  Deposit
                </span>
              </Button>

              <Button
                size="medium"
                onClick={() => {
                  toggleModal(EModalType.CASHIER, "open", { type: "WITHDRAW" });
                }}
              >
                <Image
                  src="/assets/img/app/header/withdraw-arrow.svg"
                  alt="Withdraw"
                  width={20}
                  height={20}
                />
                <span style={{ letterSpacing: "2px" }} className="hide-extra">
                  Withdraw
                </span>
              </Button>
            </div>

            {me ? (
              <div className="user-container">
                <div className="balance">
                  <Image
                    src="/assets/img/app/chips.svg"
                    alt="Chips"
                    width={16}
                    height={16}
                  />
                  <span
                    className="gradient-primary"
                    style={{
                      fontSize: me.wallet?.balance > 1000000 ? "13px" : "16px",
                    }}
                  >
                    {commafy(me.wallet?.balance)}
                  </span>
                </div>

                <div
                  className="user"
                  onClick={() => {
                    toggleModal(EModalType.PROFILE, "open");
                  }}
                >
                  <div>
                    <span className="display-name">{me.displayName}</span>
                    <span className="level">LEVEL {me.currentLevel.Level}</span>
                  </div>
                  <div className="avatar">
                    <Image
                      src={me.avatar}
                      width={30}
                      height={30}
                      alt="User Avatar"
                    />
                  </div>
                </div>
              </div>
            ) : (
              <Button
                type="button"
                size="medium"
                className="ml-2"
                onClick={() =>
                  navigateTo(
                    `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/steam`,
                    false
                  )
                }
              >
                <span style={{ letterSpacing: "2px" }} className="hide-extra">
                  SIGN IN
                </span>
              </Button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export { Header };
