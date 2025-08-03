import { Trans } from "@lingui/react/macro";

import { cn } from "@/lib/utils";

interface CreateBattleFormItemProps {
  title: string | React.ReactNode;
  description: string | React.ReactNode;
  state: boolean;
  hoverBg: string;
  hoverBorder: string;
  hoverText: string;
  Icon: React.ComponentType<{ className?: string }>;
  setState: () => void;
  disabled?: boolean;
}
const CreateBattleFormItem = ({
  title,
  description,
  state,
  hoverBg,
  hoverBorder,
  hoverText,
  Icon,
  setState,
  disabled = false,
}: CreateBattleFormItemProps) => {
  return (
    <div
      className={cn(
        "flex w-full h-full transition-colors relative duration-200 ease-out cursor-pointer gap-6 rounded border border-dark-1 bg-dark-2 py-6 px-6",
        state && `${hoverBg} ${hoverBorder}`,
        !state && "hover:bg-[#202430] hover:border-[#202430]",
        // selectedMode === EBattleMode.GROUP && "cursor-not-allowed",
      )}
      onClick={setState}
    >
      {disabled && (
        <div className="absolute left-0 top-0 flex size-full items-center justify-center rounded bg-dark-2/90 p-6 text-center text-sm font-medium text-light-2 backdrop-blur-sm">
          {/* Cursed mode is not available in group battles. */}
          {title}{" "}
          <Trans id="battle.create.item.mode_not_available">
            is not available in group battles.
          </Trans>
        </div>
      )}
      <div className="flex items-center">
        <Icon
          className={cn(
            "size-6 transition-colors duration-200 ease-out ",
            state ? hoverText : "text-[#707689]",
          )}
        />
      </div>
      <div className="flex flex-col gap-3">
        <div className="font-bold text-white">{title}</div>
        <div
          className={cn(
            "text-sm text-[#707689] transition-colors font-medium duration-200 ease-out",
            state ? hoverText : "text-[#707689]",
          )}
        >
          {description}
        </div>
      </div>
    </div>
  );
};

export default CreateBattleFormItem;
