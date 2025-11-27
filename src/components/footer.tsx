"use client";

/* eslint-disable react/jsx-no-comment-textnodes */
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react/macro";
import Link from "next/link";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { FooterMenu, PaymentProviders } from "@/features/app/constants/footer";
import { useAppStore } from "@/features/app/store";
import { useDebug } from "@/hooks/useDebug";
import Copy from "@/icons/copy.svg";

import { LogoArea } from "./app-siderbar-logo-area";
import { Imgproxy } from "./imgproxy";
import { LanguageSelector } from "./language-selector";

import { IUser } from "@/features/user/types";

const Footer = React.memo(({ user }: { user: IUser | null }) => {
  const { me: storeMe } = useAppStore(useShallow((state) => ({ me: state.me })));
  const { toggle } = useDebug();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const me = mounted ? storeMe : user;

  // Only use clipboard and toggle on client
  const copySupportEmail = () => {
    if (typeof window !== "undefined" && navigator?.clipboard) {
      navigator.clipboard.writeText("support@csgold.bet");
    }
  };

  return (
    <footer className="flex w-full justify-center border-t border-dark-1 bg-dark-4 py-12">
      <div className="main-padding mx-auto box-border flex size-full flex-1 flex-col gap-4 text-light-3">
        <div className="grid grid-cols-[4fr_5fr] gap-16 max-lg:grid-cols-[1fr] max-lg:gap-12">
          <div className="flex flex-col justify-between gap-6 text-sm max-lg:order-1 lg:h-full lg:max-w-lg">
            <LogoArea footer />
            <div className="flex flex-col gap-6">
              <div className="text-sm font-medium  text-light-2">
                The Fastest Growing CS2 (CS:GO) Unboxing Site. <br />
                <br />{" "}
                <span className="text-light-3">
                  CSGOLD.gg is independent and not affiliated with, endorsed by,
                  or connected to Counter-Strike, Valve LLC, Steam, or any of
                  its subsidiaries or affiliates.
                </span>
              </div>

              <div
                className="flex max-w-fit cursor-pointer items-center gap-1.5 text-xs font-semibold text-light-2 hover:text-yellow-2"
                onClick={() => copySupportEmail()}
              >
                <p className="uppercase">support@csgold.bet</p>
                <Copy className="size-4" />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {PaymentProviders.map((provider) => (
                <div className="rounded-lg bg-dark-2 p-1.5 px-6" key={provider}>
                  <Imgproxy
                    key={provider}
                    src={`https://cdn.csgold.gg/providers/${provider}`}
                    alt="Payment Provider"
                    className="h-6 w-auto grayscale"
                  />
                </div>
              ))}
            </div>

            <LanguageSelector className="max-w-fit" />
          </div>
          <div className="grid grid-cols-[repeat(4,auto)] gap-16 max-md:grid-cols-[repeat(auto-fill,minmax(130px,1fr))] max-md:gap-x-12 max-md:gap-y-8">
            {FooterMenu.map((section) => (
              <div
                key={section.name.id}
                className="flex flex-col gap-6 lg:gap-8"
              >
                <div className="text-xs font-bold uppercase text-light-4">
                  {i18n._(section.name)}
                </div>
                <div className="flex flex-col gap-3 text-sm font-bold uppercase text-light-2 lg:gap-6">
                  {section.items.map((item) => {
                    if (item.needsAuth && !me) return null;

                    return (
                      <Link
                        key={item.name.id}
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="max-w-fit transition-colors duration-200 ease-in-out hover:text-yellow-2"
                      >
                        <div
                          key={item.href}
                          className="flex items-center gap-2 lg:gap-3"
                        >
                          {item.icon && <item.icon className="!size-[18px]" />}
                          <span>{i18n._(item.name)}</span>
                          {/* {item.external && (
                            <ExternalLinkIcon className="size-4" />
                          )} */}
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-3 h-px w-full bg-dark-1" />
        <div className="flex w-full justify-between gap-3 max-lg:flex-col">
          <p className="text-xs font-semibold">
            &copy; 2025 <span onDoubleClick={toggle}>CSGOLD.gg</span> |{" "}
            <Trans id="footer.description.3">All rights reserved.</Trans>
          </p>
          <p className="text-xs font-medium">
            CSGOLD{" "}
            <Trans id="footer.description.2">is owned and operated by </Trans>
            Opuline LTD located at Kalymnou 1, 6037, Larnaca, Cyprus.
          </p>
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = "Footer";

export default Footer;
