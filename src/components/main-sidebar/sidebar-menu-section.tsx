import type { MessageDescriptor } from "@lingui/core";
import { i18n } from "@lingui/core";
import { ChevronDown } from "lucide-react";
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
import { ConfigurableSnow } from "../snow-assets";

interface SidebarMenuSectionProps {
  title: MessageDescriptor | React.ReactNode;
  items: SidebarMenuItemType[] | React.ReactNode;
  open: boolean;
  setOpen: (open: boolean) => void;
  needsAuth?: boolean;
  hasSnow?: boolean;
  className?: string;
}

function isMessageDescriptor(obj: unknown): obj is MessageDescriptor {
  return typeof obj === "object" && obj !== null && "id" in obj;
}

export function SidebarMenuSection({
  title,
  items,
  open,
  setOpen,
  needsAuth,
  hasSnow,
  className,
}: SidebarMenuSectionProps) {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const pathname = usePathname();

  const { openModal } = useModal(EModalType.SSO_MODAL);

  const { isDesktop } = useDeviceSize();

  const isMessageDescriptorTitle = isMessageDescriptor(title);

  return (
    <div className={"relative rounded-lg bg-dark-1 select-none"}>
      {settings.eventMode === "xmas" && hasSnow && (
        <ConfigurableSnow
          variant="1" // center
          size="small"
          className="absolute !w-10 top-1 left-1.5 z-0 -translate-y-1/2"
        />
      )}
      <div
        className={cn(
          "flex cursor-pointer items-center justify-between p-4 text-light-3 transition-all ease-in-out hover:text-light-2 group-data-[collapsible=icon]:justify-center",
          className,
        )}
        onClick={() => {
          if (needsAuth && !me) {
            openModal();
          } else {
            setOpen(!open);
          }
        }}
      >
        <div
          className={cn("text-xs font-semibold uppercase", {
            truncate: isMessageDescriptorTitle,
          })}
        >
          {isMessageDescriptorTitle ? i18n._(title) : title}
        </div>
        {(!needsAuth || me) && (
          <ChevronDown
            className={cn(
              "size-4 min-w-max transition-all duration-200 ease-in-out",
              {
                "rotate-180": open,
                "group-data-[collapsible=icon]:hidden":
                  !isMessageDescriptorTitle,
              },
            )}
          />
        )}
      </div>
      <div
        className={cn(
          "grid transition-all duration-300 ease-in-out overflow-hidden ease-[cubic-bezier(0.8,-0.4,0.5,1)]",
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden gap-4 flex flex-col">
          {Array.isArray(items)
            ? items.map((item) => (
                <div
                  key={item.name.id}
                  className="flex w-full items-center last:mb-4"
                >
                  <Link
                    href={item.href}
                    className="group/section flex w-full items-center justify-start !gap-2 overflow-hidden px-4 text-sm text-light-4 transition-all duration-200 *:transition-colors *:duration-150 *:ease-in-out group-data-[collapsible=icon]:!px-3"
                    aria-current={
                      pathname.startsWith(item.href) ? "true" : "false"
                    }
                    onClick={(e) => {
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
                      <item.icon className="!size-4 min-w-fit group-hover/section:text-light-1 group-aria-[current=true]/section:text-light-1" />
                    )}
                    <span className="truncate font-semibold group-hover/section:text-light-1 group-aria-[current=true]/section:text-light-1">
                      {item.href === "?a=support"
                        ? "Support"
                        : i18n._(item.name)}
                    </span>
                  </Link>
                </div>
              ))
            : items}
        </div>
      </div>
    </div>
  );
}
