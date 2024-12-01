import {
  CategoryScale,
  Chart,
  LinearScale,
  LineElement,
  PointElement,
} from "chart.js";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";

import { useAffiliatesContext } from "@/contexts/AffiliatesContext";
import { useAppContext } from "@/contexts/AppContext";
import { getHistory } from "@/features/affiliates/domain";
import type { IAffiliateHistory } from "@/features/affiliates/types";

Chart.register(LinearScale, CategoryScale, PointElement, LineElement);

const Stats = () => {
  const { fontFamily } = useAppContext();
  const { start, end } = useAffiliatesContext();
  const [history, setHistory] = useState<IAffiliateHistory[]>([]);

  useEffect(() => {
    const fetch = async () => {
      const { data } = await getHistory(start, end);
      setHistory(data);
    };

    fetch();
  }, [start, end]);

  const labels = [history.map((h) => h.date)];
  const data = {
    labels,
    datasets: [
      {
        data: [history.map((h) => h.wagered)],
        fill: false,
        borderColor: "#F6C358",
        borderWidth: 1.5,
        borderDash: [4, 4],
        pointBorderColor: "#7a6123",
        pointRadius: 4,
        pointBorderWidth: 2,
        pointBackgroundColor: "#F6C358",
      },
    ],
  };

  const options = {
    responsive: true,
    type: "line",
    scales: {
      x: {
        ticks: {
          color: "rgba(255,255,255,0.5)",
          font: {
            family: fontFamily,
            size: 12,
          },
        },
      },
      y: {
        grid: {
          // dashed line
          lineWidth: 1,
          drawTicks: true,
          circular: true,
          color: "#1A1A1A",
        },
        ticks: {
          color: "rgba(255,255,255,0.5)",
          font: {
            family: fontFamily,
            size: 12,
          },
        },
      },
    },
  };

  return <Line data={data} height={70} options={options} />;
};

export { Stats };
