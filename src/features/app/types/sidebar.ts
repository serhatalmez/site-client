import type { MessageDescriptor } from "@lingui/core";

interface SidebarMenuItemType {
  name: MessageDescriptor;
  href: string;
  external?: boolean;
  icon?: React.ElementType;
  needsAuth?: boolean;
  isGambling?: boolean;
  action?: () => void;
  description?: MessageDescriptor; // For themeB sidebar descriptions
}

export type { SidebarMenuItemType };

