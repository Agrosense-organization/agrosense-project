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
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

function SoilChart({ soilMoisture }) {
  const [history, setHistory] = useState([40, 42, 38, 45, 44, 46, 43]);

  useEffect(() => {
    if (typeof soilMoisture === "number") {
      setHistory((prev) => [...prev.slice(1), soilMoisture]);
    }
  }, [soilMoisture]);

  const data = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"],
    datasets: [
      {
        label: "Soil Moisture %",
        data: history,
        borderColor: soilMoisture < 45 ? "#f59e0b" : "green",
        backgroundColor: soilMoisture < 45 ? "rgba(245,158,11,0.2)" : "rgba(0,128,0,0.2)",
        tension: 0.4,
      },
    ],
  };

  return <Line data={data} />;
}

export default SoilChart;