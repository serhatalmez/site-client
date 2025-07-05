import { ItemName } from "@/app/battles/components/item-name";
import { resultCircleStyles } from "@/features/upgrader/constants";
import { type UpgraderResultComponentProps } from "@/features/upgrader/types";

const UpgraderResult = ({
  type,
  skinValue,
  selectedSkin,
}: UpgraderResultComponentProps) => {
  const styles = resultCircleStyles(type || "selected");
  const middleCircleBackground = styles.middleCircleBackground;
  const mainBackground = styles.mainBackground;
  return (
    <div
      className="h-[268px] w-[318px] rounded-2xl p-px pt-[0.5px]"
      style={{ background: mainBackground }}
    >
      <div className="relative flex size-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#20232D] to-dark-3">
        <div className="absolute flex size-full items-center justify-center px-8 py-4">
          <div className="flex size-full flex-col justify-between">
            {selectedSkin && (
              <ItemName
                breakLine
                name={selectedSkin}
                className="mb-1 w-full text-center text-white"
              />
            )}
          </div>
        </div>
        <div className="flex size-[207px] items-center justify-center rounded-full border border-solid border-dark-1">
          <div
            className="flex size-3/4 items-center justify-center rounded-full bg-dark-2"
            style={{ background: middleCircleBackground }}
          >
            <div className="text-[60px] font-bold text-light-5">?</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgraderResult;
