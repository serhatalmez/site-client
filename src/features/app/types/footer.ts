import type { MessageDescriptor } from "@lingui/core";

interface FooterMenuItemType {
  name: MessageDescriptor;
  href: string;
  external?: boolean;
  icon?: React.ElementType;
  needsAuth?: boolean;
  action?: () => void;
}

export type { FooterMenuItemType };
