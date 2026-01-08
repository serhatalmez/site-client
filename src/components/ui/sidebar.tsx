"use client";

import { Slot } from "@radix-ui/react-slot";
import { TooltipArrow } from "@radix-ui/react-tooltip";
import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import * as React from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import SidebarIcon from "@/icons/sidebar.svg";
import { cn } from "@/lib/utils";

import { getSiteTheme } from "@/utils/get-theme";
import { Sheet, SheetContent } from "./sheet";

const SIDEBAR_WIDTH_MOBILE = "16rem";

const Sidebar = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div"> & {
    side?: "left" | "right";
    collapsible?: "offcanvas" | "icon";
    width?: string;
    open?: boolean;
    setOpen?: (open: boolean) => void;
  }
>(
  (
    {
      side = "left",
      collapsible = "offcanvas",
      open = true,
      className,
      children,
      setOpen,
      width = SIDEBAR_WIDTH_MOBILE,
      ...props
    },
    ref,
  ) => {
    const { isDesktop } = useDeviceSize();
    const currentTheme = getSiteTheme();
    const [state, setState] = React.useState<"expanded" | "collapsed">(
      "expanded",
    );

    function onOpenChange(open: boolean) {
      setState(open ? "expanded" : "collapsed");
      setOpen?.(open);
    }

    React.useEffect(() => {
      onOpenChange(open);
    }, [open]);

    React.useEffect(() => {
      document.documentElement.style.setProperty("--sidebar-width", width);
      document.documentElement.style.setProperty(
        "--sidebar-width-icon",
        "3.55rem",
      );
    }, [width]);

    if (!isDesktop) {
      return (
        <Sheet open={open} onOpenChange={onOpenChange} {...props}>
          <SheetContent
            data-sidebar="sidebar"
            data-mobile="true"
            className="z-[200] mt-[60px] max-h-[calc(100vh-60px)] max-w-[--sidebar-width] bg-dark-5 p-0 text-sidebar-foreground max-lg:mt-[61px] max-lg:max-h-[calc(100vh-124px)]"
            style={
              {
                "--sidebar-width": "100%",
              } as React.CSSProperties
            }
            side={side}
          >
            <div className={cn("flex size-full flex-col", className)}>
              {children}
            </div>
          </SheetContent>
        </Sheet>
      );
    }

    return (
      <div
        ref={ref}
        className="group peer hidden shrink-0 text-sidebar-foreground lg:block"
        data-state={state}
        data-collapsible={state === "collapsed" ? collapsible : ""}
        data-side={side}
      >
        {/* Remove hidden from here to enable the sidebar on mobile */}
        {/* This is what handles the sidebar gap on desktop */}
        <div
          className={cn(
            "relative h-svh w-[--sidebar-width] bg-transparent transition-[width] duration-300 ease-in-out",
            "group-data-[collapsible=offcanvas]:w-0",
            "group-data-[side=right]:rotate-180",
            "group-data-[collapsible=icon]:w-[--sidebar-width-icon]",
          )}
        />
        {/* Remove hidden from here to enable the sidebar on mobile */}
        <div
          className={cn(
            "fixed inset-y-0 z-10 h-svh w-[--sidebar-width] transition-[left,right,width] duration-300 ease-in-out max-md:fixed md:flex",
            side === "left"
              ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]"
              : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]",
            "group-data-[collapsible=icon]:w-[--sidebar-width-icon] border-dark-1  group-data-[side=left]:border-r group-data-[side=right]:border-l",
            className,
            currentTheme.sidebarTheme === "themeC" && "border-header-border",
          )}
          {...props}
        >
          <div
            data-sidebar="sidebar"
            className="flex size-full flex-col bg-chat-background"
          >
            {children}
          </div>
        </div>
      </div>
    );
  },
);
Sidebar.displayName = "Sidebar";

const SidebarTrigger = React.forwardRef<
  React.ElementRef<typeof Button>,
  React.ComponentProps<typeof Button>
>(({ onClick, children, ...props }, ref) => {
  // const { toggleSidebar } = useSidebar();

  return (
    <Button
      ref={ref}
      data-sidebar="trigger"
      variant="ghost"
      size="icon"
      className="transition"
      onClick={(event) => {
        onClick?.(event);
        // toggleSidebar();
      }}
      {...props}
    >
      {children || <SidebarIcon />}
      <span className="sr-only">Toggle Sidebar</span>
    </Button>
  );
});
SidebarTrigger.displayName = "SidebarTrigger";

const SidebarHeader = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="header"
      className={cn("flex flex-col gap-2 p-2", className)}
      {...props}
    />
  );
});
SidebarHeader.displayName = "SidebarHeader";

const SidebarSeparator = React.forwardRef<
  React.ElementRef<typeof Separator>,
  React.ComponentProps<typeof Separator>
>(({ className, ...props }, ref) => {
  return (
    <Separator
      ref={ref}
      data-sidebar="separator"
      className={cn("w-auto bg-dark-1", className)}
      {...props}
    />
  );
});
SidebarSeparator.displayName = "SidebarSeparator";

const SidebarContent = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden",
        className,
      )}
      {...props}
    />
  );
});
SidebarContent.displayName = "SidebarContent";

const SidebarGroup = React.forwardRef<
  HTMLDivElement,
  React.ComponentProps<"div">
>(({ className, ...props }, ref) => {
  return (
    <div
      ref={ref}
      data-sidebar="group"
      className={cn(
        "relative flex h-full w-full min-w-0 flex-col p-2",
        className,
      )}
      {...props}
    />
  );
});
SidebarGroup.displayName = "SidebarGroup";

const SidebarMenu = React.forwardRef<
  HTMLUListElement,
  React.ComponentProps<"ul">
>(({ className, ...props }, ref) => (
  <ul
    ref={ref}
    data-sidebar="menu"
    className={cn("flex w-full min-w-0 flex-col gap-0", className)}
    {...props}
  />
));
SidebarMenu.displayName = "SidebarMenu";

const SidebarMenuItem = React.forwardRef<
  HTMLLIElement,
  React.ComponentProps<"li">
>(({ className, ...props }, ref) => (
  <li
    ref={ref}
    data-sidebar="menu-item"
    className={cn("group/menu-item relative cursor-pointer", className)}
    {...props}
  />
));
SidebarMenuItem.displayName = "SidebarMenuItem";

const sidebarMenuButtonVariants = cva(
  "peer/menu-button flex w-full items-center gap-3 overflow-hidden rounded text-left text-sm font-semibold outline-none transition-all focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 group-has-[[data-sidebar=menu-action]]/menu-item:pr-8 aria-disabled:pointer-events-none aria-disabled:opacity-50  data-[active=true]:text-light-1 group-data-[collapsible=icon]:px-3 [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:data-[active=true]:!text-yellow-2 ",
  {
    variants: {
      variant: {
        default: "text-light-3 hover:text-white",
        outline: "bg-dark-1 hover:text-white",
      },
      size: {
        default: "h-8",
        sm: "h-7",
        lg: "h-auto",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

const SidebarMenuButton = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<"button"> & {
    asChild?: boolean;
    isActive?: boolean;
    tooltip?: string | React.ComponentProps<typeof TooltipContent>;
    isGreen?: boolean;
  } & VariantProps<typeof sidebarMenuButtonVariants>
>(
  (
    {
      asChild = false,
      isActive = false,
      variant = "default",
      size = "default",
      isGreen = false,
      tooltip,
      className,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";

    const button = (
      <Comp
        ref={ref}
        data-sidebar="menu-button"
        data-size={size}
        data-active={isActive}
        className={cn(sidebarMenuButtonVariants({ variant, size }), className)}
        {...props}
      />
    );

    if (!tooltip) {
      return button;
    }

    if (typeof tooltip === "string") {
      tooltip = {
        children: tooltip,
      };
    }

    return (
      <TooltipProvider delayDuration={0}>
        <Tooltip>
          <TooltipTrigger asChild>{button}</TooltipTrigger>
          <TooltipContent
            side="right"
            align="center"
            className="hidden group-data-[collapsible=icon]:flex"
            sideOffset={6}
            {...tooltip}
          >
            {tooltip.children}
            <TooltipArrow className="fill-light-5" />
          </TooltipContent>
        </Tooltip>
      </TooltipProvider>
    );
  },
);
SidebarMenuButton.displayName = "SidebarMenuButton";

export {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarSeparator
};

