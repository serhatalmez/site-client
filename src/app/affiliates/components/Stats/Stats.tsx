import {
  CategoryScale,
  Chart,
  LinearScale,
  LineElement,
  PointElement,
} from "chart.js";
import { Line } from "react-chartjs-2";

import { useAppContext } from "@/contexts/AppContext";

Chart.register(LinearScale, CategoryScale, PointElement, LineElement);

const Stats = () => {
  const { fontFamily } = useAppContext();
  const labels = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "10",
    "11",
    "12",
    "13",
    "14",
    "15",
    "16",
    "17",
    "18",
    "19",
    "20",
    "21",
    "22",
    "23",
    "24",
    "25",
    "26",
    "27",
    "28",
    "29",
    "30",
  ];
  const data = {
    labels,
    datasets: [
      {
        data: [
          0, 100, 300, 200, 600, 400, 500, 700, 800, 900, 1000, 1100, 400, 500,
          700, 800, 900, 333, 555, 400, 500, 700, 800, 900, 666, 1100, 400, 500,
          700, 0,
        ],
        fill: true,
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
