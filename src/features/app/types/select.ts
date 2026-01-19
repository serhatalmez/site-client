import { MessageDescriptor } from "@lingui/core";

interface StaticSelectOptionValueInterface {
  label: MessageDescriptor;
  selectedClassName?: string;
  icon?: React.ElementType;
  additionalData?: Record<string, any>;
  disabled?: boolean;
  filterFn?: (value: any) => boolean;
  sortFn?: (a: any, b: any) => number;
}

type StaticSelectOptionsType = Record<string, StaticSelectOptionValueInterface>;

export type { StaticSelectOptionValueInterface, StaticSelectOptionsType };
