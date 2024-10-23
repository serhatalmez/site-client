import Image from "next/image";

import "@/app/plinko/components/History/HistoryCard/HistoryCard.scss";
import { plinkoPayoutToColor } from "@/app/plinko/utils/plinkoPayoutToColor";

const HistoryCard = ({
  avatar,
  multiplier,
  amount,
}: {
  avatar: string;
  multiplier: number;
  amount: number;
}) => {
  return (
    <div className="card-horizontal"
      style={
        {
          background: `linear-gradient(270deg, ${plinkoPayoutToColor(multiplier, 1)}3b 0%,  ${plinkoPayoutToColor(multiplier, 1)}00 100%), linear-gradient(270deg, rgba(255, 255, 255, 0.0) 0%, rgba(255, 255, 255, 0.04) 100%)`,
        }
      }
    >
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "50px",
        }}
      >
        <Image
          height={48}
          width={48}
          src={avatar}
          alt={"Avatar"}
          className="card-image-horizontal"
          style={{
            objectFit: "scale-down",
            zIndex: 2,
            borderRadius: "50%",
            border: `2px solid ${plinkoPayoutToColor(multiplier, 1)}`,
          }}
        />
      </div>

      <div
        className="multiplier-section-horizontal"
        style={{
          color: plinkoPayoutToColor(multiplier, 1)
        }}
      >
        <div className="multiplier-text"
          style={
            {
              background: plinkoPayoutToColor(multiplier, 0),
            }
          }
        >
          {multiplier.toFixed(2)}X
        </div>
      </div>

      <div className="price-section-horizontal">
        {amount.toFixed(2)}
        <Image
          src="/assets/img/app/chips.svg"
          alt=""
          width={16}
          height={16}
          style={{ marginRight: 5 }}
        />
      </div>
    </div>
  );
};

export { HistoryCard };
