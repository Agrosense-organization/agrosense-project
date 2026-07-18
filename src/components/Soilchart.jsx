import React, { useEffect, useState } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

function SoilChart({ soilMoisture }) {
  const [history, setHistory] = useState([40, 42, 38, 45, 44, 46, 43]);

  useEffect(() => {
    if (typeof soilMoisture === "number") {
      setHistory((prev) => [...prev.slice(1), soilMoisture]);
    }
  }, [soilMoisture]);

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Live"],
    datasets: [
      {
        label: "Soil Moisture %",
        data: history,
        borderColor: soilMoisture < 45 ? "#f59e0b" : "#2e7d32",
        backgroundColor: soilMoisture < 45 ? "rgba(245,158,11,0.18)" : "rgba(46,125,50,0.18)",
        pointBackgroundColor: soilMoisture < 45 ? "#f59e0b" : "#2e7d32",
        pointBorderColor: "#ffffff",
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 3,
        fill: true,
        tension: 0.38,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    animation: {
      duration: 900,
      easing: "easeOutQuart",
    },
    interaction: {
      mode: "index",
      intersect: false,
    },
    plugins: {
      legend: {
        display: true,
        labels: {
          color: "#2f3e2f",
          boxWidth: 12,
          usePointStyle: true,
        },
      },
      tooltip: {
        backgroundColor: "rgba(18, 50, 24, 0.95)",
        titleColor: "#f8fff8",
        bodyColor: "#eaf7ea",
        padding: 10,
        displayColors: false,
      },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#567056" },
      },
      y: {
        min: 30,
        max: 80,
        ticks: { color: "#567056" },
        grid: { color: "rgba(46,125,50,0.12)" },
      },
    },
  };

  return (
    <div style={{ height: "280px" }}>
      <Line data={data} options={options} />
    </div>
  );
}

export default SoilChart;