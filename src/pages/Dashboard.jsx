import React, { useState, useEffect } from "react";
import { FaTint, FaLeaf, FaFlask } from "react-icons/fa";
import SoilChart from "../components/Soilchart";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";

function Dashboard() {
const [data, setData] = useState({
  temperature: 29,
  soilMoisture: 42,
  cropHealth: "Healthy",
  sensors: 3,

  totalFields: 3,
  humidity: 68,
  nitrogen: 44.3,
  ph: 6.5,

  aiRecommendation: "Increase irrigation in East Orchard",

  activeAlerts: 1
});

  useEffect(() => {
    const interval = setInterval(() => {
      const temp = Math.floor(Math.random() * 8) + 25;
      const moisture = Math.floor(Math.random() * 21) + 40;
      const sensors = Math.floor(Math.random() * 3) + 1;

      let health = "Healthy";
      if (moisture < 45) health = "Needs Water";
      if (temp > 31) health = "Warning";

 setData({
  temperature: temp,
  soilMoisture: moisture,
  cropHealth: health,
  sensors: sensors,

  totalFields: 3,
humidity: Math.floor(Math.random() * 21) + 60,        
nitrogen: (Math.random() * 20 + 35).toFixed(1),       
ph: (Math.random() * 1 + 6).toFixed(1),           
  aiRecommendation:
    moisture < 45
      ? "Increase irrigation in East Orchard"
      : "Field conditions are optimal",

  activeAlerts: moisture < 45 ? 1 : 0
});
    }, 5000);

    return () => clearInterval(interval);
  }, []);
  return (
    <>

<div className="container-fluid mt-3">
  <h2 className="fw-bold text-success">
    🌿 AgroSense – Telemetry-Driven Crop Prescription System
  </h2>
  <p className="text-muted">
    Smart Agriculture Monitoring System
  </p>
</div>
         <div className="row g-3 mb-4">

            <div className="col-lg-3 col-md-6">
              <DashboardCard
                title="Temperature"
                value={`${data.temperature}°C`}
                color="text-success"
              />
            </div>

            <div className="col-lg-3 col-md-6">
              <DashboardCard
                title="Soil Moisture"
                value={`${data.soilMoisture}%`}
                color="text-primary"
              />
            </div>

            <div className="col-lg-3 col-md-6">
              <DashboardCard
                title="Crop Health"
                value={data.cropHealth}
                color="text-success"
              />
            </div>

            <div className="col-lg-3 col-md-6">
              <DashboardCard
                title="Sensors"
                value={`${data.sensors}/3 Online`}
                color="text-warning"
              />
            </div>
          </div>
          <div className="row mt-4">

    <div className="col-lg-8">
        <div className="card shadow p-3 h-100">
            <h4>Weekly Soil Moisture</h4>
            <SoilChart soilMoisture={data.soilMoisture} />
        </div>
    </div>

    <div className="col-lg-4">
        <div className="card shadow p-3 h-100">
            <h4>Today's Status</h4>

            <div className="mb-3">
                🌡️ Temperature: <strong>{data.temperature}°C</strong>
            </div>

            <div className="mb-3">
                💧 Soil Moisture: <strong>{data.soilMoisture}%</strong>
            </div>

            <div className="mb-3">
                🌱 Crop Health: <strong>{data.cropHealth}</strong>
            </div>

            <div className="mb-3">
                📡 Sensors: <strong>{data.sensors}/3 Online</strong>
            </div>
            <div className="mb-3">
                <FaTint className="me-2 text-primary" /> Humidity: <strong>{data.humidity}%</strong>
            </div>
            <div className="mb-3">
                <FaLeaf className="me-2 text-success" /> Nitrogen: <strong>{data.nitrogen} mg/kg</strong>
            </div>
            <div className="mb-3">
                <FaFlask className="me-2 text-warning" /> Soil pH: <strong>{data.ph}</strong>
            </div>


        </div>
    </div>

</div>
<div className="row mt-4">

    <div className="col-md-3">
        <DashboardCard
            title="Total Fields"
            value={`${data.totalFields} Active`}
            color="text-success"
        />
    </div>

    <div className="col-md-3">
        <DashboardCard
            title="Humidity"
            value={`${data.humidity}%`}
            color="text-primary"
        />
    </div>

    <div className="col-md-3">
        <DashboardCard
            title="Nitrogen"
            value={`${data.nitrogen} mg/kg`}
            color="text-warning"
        />
    </div>

    <div className="col-md-3">
        <DashboardCard
            title="Soil pH"
            value={data.ph}
            color="text-danger"
        />
    </div>

</div>
<div className="card shadow p-3 mt-4">
    <h4>🤖 AI Recommendation Summary</h4>
    <div className="alert alert-success">
        {data.aiRecommendation}
    </div>
</div>

<div className="card shadow p-3 mt-4 mb-4">
    <h4>🚨 Active Alerts</h4>

    {data.activeAlerts > 0 ? (
        <div className="alert alert-danger">
            Low Soil Moisture detected.
        </div>
    ) : (
        <div className="alert alert-success">
            No Active Alerts.
        </div>
    )}
</div>

</>
  );
}

export default Dashboard;