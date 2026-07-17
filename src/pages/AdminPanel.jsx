import React, { useEffect, useState } from "react";
import { FaUsers, FaChartBar, FaBell } from "react-icons/fa";

function AdminPanel() {
  const [metrics, setMetrics] = useState({
    temperature: 29,
    soilMoisture: 42,
    humidity: 68,
    activeAlerts: 1,
    sensors: 3,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        temperature: Math.floor(Math.random() * 8) + 25,
        soilMoisture: Math.floor(Math.random() * 21) + 40,
        humidity: Math.floor(Math.random() * 21) + 60,
        activeAlerts: Math.random() < 0.5 ? 1 : 0,
        sensors: Math.floor(Math.random() * 3) + 1,
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container-fluid mt-3">
      <h2 className="fw-bold text-success">Admin Panel</h2>
      <p className="text-muted">Manage system activity, users, and alerts.</p>

      <div className="row g-3 mt-2">
        <div className="col-md-3">
          <div className="card shadow p-3">
            <div className="d-flex align-items-center">
              <FaUsers className="me-2 text-primary" size={24} />
              <div>
                <h5 className="mb-0">Users</h5>
                <p className="mb-0 text-muted">{metrics.sensors}/3 Sensors Online</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <div className="d-flex align-items-center">
              <FaChartBar className="me-2 text-success" size={24} />
              <div>
                <h5 className="mb-0">Analytics</h5>
                <p className="mb-0 text-muted">{metrics.temperature}°C · {metrics.soilMoisture}%</p>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card shadow p-3">
            <div className="d-flex align-items-center">
              <FaBell className="me-2 text-warning" size={24} />
              <div>
                <h5 className="mb-0">Alerts</h5>
                <p className="mb-0 text-muted">{metrics.activeAlerts} Active</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      <div className="card shadow p-4 mt-4">
        <h4>Recent Activity</h4>
        <ul className="mb-0">
          <li>Live temperature updated to {metrics.temperature}°C</li>
          <li>Soil moisture is now {metrics.soilMoisture}%</li>
          <li>Humidity is {metrics.humidity}% and {metrics.activeAlerts > 0 ? "an alert is active" : "no alert is active"}</li>
        </ul>
      </div>
    </div>
  );
}

export default AdminPanel;
