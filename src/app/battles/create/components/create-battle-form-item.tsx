import { cn } from "@/lib/utils";

interface CreateBattleFormItemProps {
  title: string;
  description: string;
  state: boolean;
  hoverBg: string;
  hoverBorder: string;
  hoverText: string;
  Icon: React.ComponentType<{ className?: string }>;
  setState: () => void;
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
}: CreateBattleFormItemProps) => {
  return (
    <div
      className={cn(
        "flex w-full transition-colors duration-200 ease-out md:h-[130px] h-[114px] cursor-pointer gap-6 rounded border border-dark-1 bg-dark-2 py-4 px-6",
        state && `${hoverBg} ${hoverBorder}`,
        !state && "hover:bg-[#202430] hover:border-[#202430]",
      )}
      onClick={setState}
    >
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
