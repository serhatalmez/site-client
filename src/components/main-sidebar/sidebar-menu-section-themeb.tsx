import type { MessageDescriptor } from "@lingui/core";
import { i18n } from "@lingui/core";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import type { SidebarMenuItemType } from "@/features/app/types/sidebar";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";

interface SidebarMenuSectionThemeBProps {
  title?: MessageDescriptor | React.ReactNode;
  items: SidebarMenuItemType[] | React.ReactNode;
  needsAuth?: boolean;
}

function isMessageDescriptor(obj: unknown): obj is MessageDescriptor {
  return typeof obj === "object" && obj !== null && "id" in obj;
}

export function SidebarMenuSectionThemeB({
  title,
  items,
  needsAuth,
}: SidebarMenuSectionThemeBProps) {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const pathname = usePathname();
  const currentTheme = settings.themeName;
  const { openModal } = useModal(EModalType.SSO_MODAL);

  const { isDesktop } = useDeviceSize();

  const isMessageDescriptorTitle = isMessageDescriptor(title!);

  const handleAuthClick = () => {
    if (needsAuth && !me) {
      openModal();
    }
  };

  return (
    <div className="space-y-2">
      {title && (
        <div
          className={cn(
            "p-1 text-xs font-semibold uppercase text-light-3",
            "group-data-[collapsible=icon]:hidden",
          )}
        >
          {isMessageDescriptorTitle ? i18n._(title!) : title}
        </div>
      )}
      <div className="space-y-1">
        {Array.isArray(items)
          ? items.map((item) => (
              <div
                key={item.name.id}
                className="w-full"
                onClick={needsAuth && !me ? handleAuthClick : undefined}
              >
                <Link
                  href={needsAuth && !me ? "#" : item.href}
                  className={cn(
                    "group/section flex items-center gap-3 border-l border-transparent rounded-r-lg p-4 transition-all duration-200",
                    "hover:bg-dark-2 hover:shadow-lg hover:border-primary",
                    "group-data-[collapsible=icon]:flex-col group-data-[collapsible=icon]:gap-2 group-data-[collapsible=icon]:p-3",
                    (pathname === "/"
                      ? item.href === `/${currentTheme.homeRoute}`
                      : pathname.startsWith(item.href)) &&
                      "shadow-md border border-light-5",
                  )}
                  aria-current={
                    (
                      pathname === "/"
                        ? item.href === `/${currentTheme.homeRoute}`
                        : pathname.startsWith(item.href)
                    )
                      ? "true"
                      : "false"
                  }
                  onClick={(e) => {
                    if (needsAuth && !me) {
                      e.preventDefault();
                      return;
                    }

                    if (item.href === "?a=support") {
                      e.preventDefault();
                      item.action?.();
                      return;
                    }

                    if (!isDesktop) {
                      useAppStore.setState((state) => ({
                        sidebarStates: {
                          ...state.sidebarStates,
                          main: false,
                        },
                      }));
                    }
                  }}
                >
                  {item.icon && (
                    <item.icon
                      className={cn(
                        "!size-6 min-w-fit text-light-3 transition-colors",
                        "group-hover/section:text-primary group-aria-[current=true]/section:text-primary group-data-[collapsible=icon]:!size-4",
                      )}
                    />
                  )}
                  <div className="flex flex-col gap-0.5 overflow-hidden group-data-[collapsible=icon]:hidden">
                    <span
                      className={cn(
                        "truncate text-sm font-bold text-light-1",
                        "group-aria-[current=true]/section:text-primary",
                      )}
                    >
                      {item.href === "?a=support"
                        ? "Support"
                        : i18n._(item.name)}
                    </span>
                    {item.description && (
                      <span className="truncate text-xs text-light-3">
                        {i18n._(item.description)}
                      </span>
                    )}
                  </div>
                </Link>
              </div>
            ))
          : items}
      </div>
    </div>
  );
}
