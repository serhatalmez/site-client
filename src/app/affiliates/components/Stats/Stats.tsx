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
        borderColor: "rgba(255, 99, 132, 0.2)",
      },
    ],
  };

  return (
    <div className="scoped-class-pages-affiliates-stats gradient-border">
      <div className="stats-header">
        <p className="title">PERSONAL STATISTICS</p>
      </div>
      <Line data={data} height={70} options={{}} />
    </div>
  );
};

export { Stats };
