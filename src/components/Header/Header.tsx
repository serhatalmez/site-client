"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import { Button } from "@/components/Button";

import "./Header.scss";

const Header = () => {
  const [showTopMenu, setShowTopMenu] = useState(false);
  const router = useRouter();

  const isLoggedIn = false; // Implement login state logic

  const user = {
    wallet: { balance: 1200000 }, // Example balance
    roleLevel: 100, // Example role level
  };

  const gamemodes = [
    { name: "Roulette" },
    { name: "Blackjack" },
    { name: "Crash" },
    { name: "Coinflip" },
  ];

  const toggleMenu = () => {
    setShowTopMenu(!showTopMenu);
  };

  const setChatState = () => {
    console.log("Chat state set!");
  };

  const navigateTo = (url: string, newTab = true) => {
    if (newTab) {
      window.open(url, "_blank");
    } else {
      window.open(url, "_self")?.focus();
    }
  };

  return (
    <header className={showTopMenu ? "show" : ""}>
      <div className="mobile-only">
        <div className="logo">
          <Image
            src="/assets/logo-mobile.svg"
            alt="Logo"
            width={100}
            height={50}
          />
        </div>
        <div className="balance">
          <Image
            src="/assets/img/app/chips.svg"
            alt="Chips"
            width={30}
            height={30}
          />
          <span
            className="gradient-primary"
            style={{
              fontSize: user.wallet?.balance > 1000000 ? "13px" : "16px",
            }}
          >
            {/* Implement bet-animatedNumber as a component */}
            {user.wallet?.balance}
          </span>
        </div>
        <div className="flex">
          <svg
            onClick={toggleMenu}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 448 512"
          >
            <path d="M0 96C0 78.33 14.33 64 32 64H416C433.7 64 448 78.33 448 96C448 113.7 433.7 128 416 128H32C14.33 128 0 113.7 0 96zM0 256C0 238.3 14.33 224 32 224H416C433.7 224 448 238.3 448 256C448 273.7 433.7 288 416 288H32C14.33 288 0 273.7 0 256zM416 448H32C14.33 448 0 433.7 0 416C0 398.3 14.33 384 32 384H416C433.7 384 448 398.3 448 416C448 433.7 433.7 448 416 448z" />
          </svg>
          <svg
            onClick={setChatState}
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
          </svg>
        </div>
      </div>

      <div className="overlay" onClick={() => setShowTopMenu(false)}></div>

      <div className="header-container">
        <div className="logo-mobile">
          <Image
            src="/assets/logo-mobile.svg"
            alt="Logo"
            className="logo"
            width={100}
            height={50}
          />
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
                /* Handle redeem code logic */ setShowTopMenu(false);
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
            {gamemodes.map((gamemode, index) => (
              <div
                key={`gamemode${index}`}
                className={`gamemode ${
                  gamemode.name.toLowerCase() === "active"
                    ? "gamemode-active"
                    : ""
                }`}
                onClick={() => {
                  window.location.href = `/${gamemode.name.toLowerCase()}`;
                  setShowTopMenu(false);
                }}
              >
                <div
                  className="glow"
                  style={{
                    opacity: gamemode.name.toLowerCase() === "active" ? 1 : 0,
                  }}
                ></div>

                <div className="gamemode-icon">
                  {gamemode.name.toUpperCase() === "ROULETTE" && (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24ZM12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"
                        fill="black"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M13.75 6.75C13.75 7.34469 13.4534 7.87009 13 8.18633V9.89125C13.4852 10.1218 13.8782 10.5148 14.1087 11H15.8137C16.1299 10.5466 16.6553 10.25 17.25 10.25C18.2165 10.25 19 11.0335 19 12C19 12.9665 18.2165 13.75 17.25 13.75C16.6553 13.75 16.1299 13.4534 15.8137 13H14.1087C13.8782 13.4852 13.4852 13.8783 13 14.1088V15.8137C13.4534 16.1299 13.75 16.6553 13.75 17.25C13.75 18.2165 12.9665 19 12 19C11.0335 19 10.25 18.2165 10.25 17.25C10.25 16.6553 10.5466 16.1299 11 15.8137V14.1088C10.5147 13.8783 10.1217 13.4853 9.89113 13H8.18633C7.87009 13.4534 7.34469 13.75 6.75 13.75C5.7835 13.75 5 12.9665 5 12C5 11.0335 5.7835 10.25 6.75 10.25C7.34469 10.25 7.87009 10.5466 8.18633 11H9.89114C10.1217 10.5148 10.5147 10.1217 11 9.89119V8.18633C10.5466 7.87009 10.25 7.34469 10.25 6.75C10.25 5.7835 11.0335 5 12 5C12.9665 5 13.75 5.7835 13.75 6.75Z"
                        fill="FFE2A6"
                      />
                    </svg>
                  )}
                  {gamemode.name.toUpperCase() === "CRASH" && (
                    <svg
                      width="25"
                      height="25"
                      viewBox="0 0 25 25"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M4 8.5L0.5 4L0 3.5H4L6 6L7.5 3.5H11L7.5 8.5L11 13H7.5L6 10.5L4 13H0.5L4 8.5Z"
                        fill="black"
                      />
                      <path
                        className="stroke-only"
                        d="M0.5 24C0.5 24 20.5 24 20.5 5"
                        stroke="black"
                        stroke-width="2"
                      />
                      <path
                        d="M20.5 0L23.9641 6H17.0359L20.5 0Z"
                        fill="black"
                      />
                    </svg>
                  )}
                  {gamemode.name.toUpperCase() === "BLACKJACK" && (
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M1.48286 2.91565C0.415926 3.20154 -0.217239 4.29821 0.0686448 5.36515L4.336 21.2911C4.62189 22.3581 5.71856 22.9912 6.78549 22.7054L17.4107 19.8583C18.4776 19.5725 19.1108 18.4758 18.8249 17.4089L14.5575 1.48286C14.2716 0.415926 13.175 -0.217239 12.108 0.0686447L1.48286 2.91565ZM10.6512 12.7544C11.1727 12.9727 11.7082 13.0108 12.2428 12.8676C13.7345 12.4678 14.5325 10.9462 14.099 9.32819C13.6306 7.58012 11.9066 6.76017 9.29714 5.51901C8.85369 5.30809 8.35138 5.06916 7.82667 4.81131C7.7575 4.77727 7.6783 4.76954 7.60365 4.78955C7.529 4.80955 7.46427 4.85584 7.42139 4.91992C7.09604 5.40535 6.78058 5.86331 6.50224 6.26736L6.50219 6.26744L6.50196 6.26778C4.86246 8.64765 3.77947 10.2197 4.24787 11.9678C4.68142 13.5858 6.13332 14.5046 7.62506 14.1049C8.15962 13.9616 8.60432 13.6609 8.94679 13.2111C9.27512 12.7798 9.44154 12.298 9.52438 11.9578C9.7662 12.211 10.1512 12.5451 10.6512 12.7544ZM9.94199 13.5159L12.0238 15.5977L9.18 16.3597L9.94199 13.5159ZM12.3217 24.0258C12.397 24.0344 12.4735 24.0388 12.551 24.0388H23.551C24.6556 24.0388 25.551 23.1433 25.551 22.0388V5.55097C25.551 4.4464 24.6556 3.55097 23.551 3.55097H17.5758L19.4151 10.4152L22.6863 13.6865L20.7976 15.5751L21.8249 19.4089C22.1108 20.4758 21.4776 21.5725 20.4107 21.8583L12.3217 24.0258Z"
                        fill="black"
                      />
                    </svg>
                  )}

                  {gamemode.name.toUpperCase() === "COINFLIP" && (
                    <svg
                      width="25"
                      height="20"
                      viewBox="0 0 25 20"
                      xmlns="http://www.w3.org/2000/svg"
                      v-else-if="gamemode.name.toUpperCase() == 'COINFLIP'"
                    >
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M9.37916 0H6.62057C3.0523 0 0.150068 4.35432 0.0705229 9.77161C0.0694081 9.84753 0.0688477 9.92367 0.0688477 10C0.0688477 10.0431 0.0690267 10.0862 0.0693837 10.1292C0.114724 15.5925 3.03055 20 6.62057 20H9.3792C12.9975 20 13.5171 15.5228 13.5171 10C13.5171 4.47723 12.9974 0 9.37916 0ZM11.4484 10C11.4484 14.5706 9.28699 18.2759 6.62079 18.2759C3.95459 18.2759 1.79321 14.5706 1.79321 10C1.79321 5.42938 3.95459 1.72415 6.62079 1.72415C9.28699 1.72415 11.4484 5.42938 11.4484 10Z"
                        fill="black"
                      />
                      <path
                        d="M6.5 16C8.433 16 10 13.3137 10 10C10 6.68629 8.433 4 6.5 4C4.567 4 3 6.68629 3 10C3 13.3137 4.567 16 6.5 16Z"
                        fill="black"
                      />
                      <path
                        fill-rule="evenodd"
                        clip-rule="evenodd"
                        d="M13.1726 10C13.1726 9.29068 13.1242 8.5986 13.0322 7.93104H13.031C12.8586 6.67932 12.5324 5.51412 12.0845 4.48276H12.086C11.6849 3.55914 11.186 2.74307 10.6119 2.06898H10.6094C9.50464 0.772422 8.12222 0 6.62085 0H9.37948C12.9978 0 15.9312 4.47723 15.9312 10C15.9312 15.486 13.0366 19.9404 9.45159 19.9994L9.40064 19.9999L9.37944 20L6.63167 20C8.12886 19.9963 9.50729 19.2244 10.6094 17.931H10.6119C11.186 17.2569 11.6849 16.4409 12.0859 15.5173H12.085C12.5329 14.4859 12.8591 13.3207 13.0315 12.069H13.0322C13.1242 11.4014 13.1726 10.7093 13.1726 10ZM6.62085 0V20L6.63167 20L6.62085 0Z"
                        fill="black"
                      />
                      <rect
                        x="16"
                        y="1"
                        width="9"
                        height="2"
                        rx="1"
                        fill="black"
                      />
                      <rect
                        x="18"
                        y="6"
                        width="4"
                        height="2"
                        rx="1"
                        fill="black"
                      />
                      <rect
                        x="20"
                        y="12"
                        width="5"
                        height="2"
                        rx="1"
                        fill="black"
                      />
                      <rect
                        x="16"
                        y="17"
                        width="8"
                        height="2"
                        rx="1"
                        fill="black"
                      />
                    </svg>
                  )}

                  {gamemode.name.toUpperCase() === "UPGRADER" && (
                    <svg
                      width="18"
                      height="24"
                      viewBox="0 0 18 24"
                      xmlns="http://www.w3.org/2000/svg"
                      v-else-if="gamemode.name.toUpperCase() == 'UPGRADER'"
                    >
                      <path d="M9 0L16.7942 7.5H1.20577L9 0Z" fill="black" />
                      <rect x="6" y="6" width="6" height="6" fill="black" />
                      <rect x="6" y="15" width="6" height="4" fill="black" />
                      <rect x="6" y="22" width="6" height="2" fill="black" />
                    </svg>
                  )}
                </div>
                <span>{gamemode.name}</span>
              </div>
            ))}
          </div>

          <div className="cashier-area">
            <div className="cashier-holder">
              <Button
                type="primary"
                size="medium"
                onClick={() => {
                  router.push("/deposit");
                  // Handle additional logic for hiding the top menu if needed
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
                  router.push("/withdraw/skins");
                  // Handle additional logic for hiding the top menu if needed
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

            {isLoggedIn ? (
              <div className="user-container">
                <div className="balance">
                  <Image src="/assets/img/app/chips.svg" alt="Chips" />
                  <span
                    className="gradient-primary"
                    style={{
                      fontSize:
                        user.wallet?.balance > 1000000 ? "13px" : "16px",
                    }}
                  >
                    {user.wallet?.balance.toLocaleString()}
                  </span>
                </div>

                <div
                  className="user"
                  onClick={() => {
                    // Handle modal logic to show the player profile
                  }}
                >
                  <div>
                    <span className="display-name">{user.displayName}</span>
                    <span className="level">
                      LEVEL {Math.floor(user.xp / 100)}
                    </span>
                  </div>
                  <div className="avatar">
                    <Image src={user.avatar} alt="User Avatar" />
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
