import { useQuery } from "@tanstack/react-query";
import {
  CategoryScale,
  Chart,
  LinearScale,
  LineElement,
  PointElement,
} from "chart.js";
import { useEffect, useState } from "react";
import { Line } from "react-chartjs-2";
import { useShallow } from "zustand/react/shallow";

import { getHistory } from "@/features/affiliates/domain";
import { useAffiliatesStore } from "@/features/affiliates/store";
import type { IAffiliateHistory } from "@/features/affiliates/types";
import { useAppStore } from "@/features/app/store";

Chart.register(LinearScale, CategoryScale, PointElement, LineElement);

const Stats = () => {
  const { fontFamily } = useAppStore(
    useShallow((state) => ({ fontFamily: state.fontFamily })),
  );
  const { start, end } = useAffiliatesStore();

  const [history, setHistory] = useState<IAffiliateHistory[]>([]);

  const { data: historyData, isLoading } = useQuery({
    queryKey: ["GET_AFFILIATE_HISTORY"],
    queryFn: () => getHistory(start, end),
  });

  useEffect(() => {
    setHistory(historyData?.data || []);
  }, [historyData]);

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
