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

  const labels = ["Today", "Yesterday", "Week", "Month"];
  const data = {
    labels,
    datasets: [
      {
        data: [12, 19, 3, 5],
        fill: false,
        backgroundColor: "rgb(255, 99, 132)",
        borderColor: "#F6C358",
        borderWidth: 1,
        pointBorderColor: "#F6C358",
        pointBackgroundColor: "#F6C358",
      },
    ],
  };

  const options = {
    responsive: true,
    scales: {
      x: {
        ticks: {
          color: "#F6C358",
          font: {
            family: fontFamily,
            size: 12,
          },
        },
      },
      y: {
        grid: {
          // dashed line
          borderDash: [1, 1],
          color: "#1A1A1A",
        },
        ticks: {
          color: "#F6C358",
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
