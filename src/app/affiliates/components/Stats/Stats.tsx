import {
  CategoryScale,
  Chart,
  LinearScale,
  LineElement,
  PointElement,
} from "chart.js";

import { Line } from "react-chartjs-2";

import "@/app/affiliates/components/Stats/Stats.scss";

Chart.register(LinearScale, CategoryScale, PointElement, LineElement);

const Stats = () => {
  const labels = ["Today", "Yesterday", "Week", "Month"];
  const data = {
    labels: labels,
    datasets: [
      {
        label: "Earnings",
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
    scales: {
      x: {
        ticks: {
          color: "#F6C358",
          font: {
            weight: "bold" as const,
            size: 12,
          },
        },
      },
      y: {
        ticks: {
          color: "#F6C358",
          font: {
            weight: "bold" as const,
            size: 12,
          },
        },
      },
    },
  };

  return (
    <div className="scoped-class-pages-affiliates-stats gradient-border">
      <div className="stats-header">
        <p className="title">PERSONAL STATISTICS</p>
      </div>
      <Line data={data} height={70} options={options} />
    </div>
  );
};

export { Stats };
