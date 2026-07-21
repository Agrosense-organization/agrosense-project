import React, { useState, useEffect } from "react";
import { FaTint, FaLeaf, FaFlask } from "react-icons/fa";
import SoilChart from "../components/Soilchart";
import Sidebar from "../components/Sidebar";
import DashboardCard from "../components/DashboardCard";
import { getDashboardSummary } from "../services/api";

function Dashboard() {
  const [data, setData] = useState({
    temperature: 0,
    soilMoisture: 0,
    cropHealth: "Loading...",
    sensors: 0,
    totalFields: 0,
    humidity: 0,
    nitrogen: 0,
    ph: 0,
    aiRecommendation: "Loading...",
    activeAlerts: 0
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const summary = await getDashboardSummary();
        setData(summary);
      } catch (err) {
        console.error("Failed to load dashboard summary:", err);
      }
    };
    
    fetchData(); // Initial load
    const interval = setInterval(fetchData, 5000); // Polling every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="container-fluid mt-3 text-start">
        <h2 className="fw-bold text-success">
          🌿 AgroSense – Telemetry-Driven Crop Prescription System
        </h2>
        <p className="text-muted">
          Smart Agriculture Monitoring System
        </p>
      </div>

      <div className="row g-3 mb-4 text-start">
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

      <div className="row mt-4 text-start">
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

      <div className="row mt-4 text-start">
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

      <div className="card shadow p-3 mt-4 text-start">
        <h4>🤖 AI Recommendation Summary</h4>
        <div className="alert alert-success">
          {data.aiRecommendation}
        </div>
      </div>

      <div className="card shadow p-3 mt-4 mb-4 text-start">
        <h4>🚨 Active Alerts</h4>
        {data.activeAlerts > 0 ? (
          <div className="alert alert-danger">
            Low Soil Moisture detected. Immediate irrigation recommended.
          </div>
        ) : (
          <div className="alert alert-success">
            No Active Alerts. All systems normal.
          </div>
        )}
      </div>
    </>
  );
}

export default Dashboard;