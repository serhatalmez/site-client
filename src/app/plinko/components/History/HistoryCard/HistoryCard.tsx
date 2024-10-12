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
    <div className="card-horizontal">
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          width: "100px",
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
          }}
        />

        <span
          style={{
            backgroundColor: plinkoPayoutToColor(multiplier, 0),
            zIndex: 0,
          }}
          className="history-image-horizontal glowing"
        ></span>
      </div>

      <div
        className="price-section-horizontal"
        style={{ color: plinkoPayoutToColor(multiplier, 1) }}
      >
        {multiplier.toFixed(2)}X
      </div>

      <div className="price-section-horizontal">
        <Image
          src="/assets/img/app/chips.svg"
          alt="Chips"
          width={16}
          height={16}
          style={{ marginRight: 5 }}
        />
        {amount.toFixed(2)}
      </div>
    </div>
  );
};

export { HistoryCard };
