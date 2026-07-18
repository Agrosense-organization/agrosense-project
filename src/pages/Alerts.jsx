import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import "./Alerts.css";

function Alerts() {
  const navigate = useNavigate();

  // Mock list of agricultural alerts
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      type: "critical",
      title: "Critically Low Soil Moisture (SN-03)",
      location: "East Orchard (Apples)",
      message: "Soil moisture has dropped to 28%, which is below the 35% critical threshold for apple trees. Immediate irrigation is highly recommended to prevent crop stress.",
      time: "10 mins ago",
      acknowledged: false,
    },
    {
      id: 2,
      type: "warning",
      title: "Nitrogen Nutrient Depletion",
      location: "East Orchard (Apples)",
      message: "Nitrogen level detected is 30 mg/kg, which is below the optimal target of 50 mg/kg. Schedule fertilizer application.",
      time: "2 hours ago",
      acknowledged: false,
    },
    {
      id: 3,
      type: "info",
      title: "Weather Advisory: Heavy Rain Forecast",
      location: "Entire Farm",
      message: "Weather stations report a 65% probability of thunderstorms and heavy rainfall on Friday. Automatic irrigation systems will be suspended.",
      time: "5 hours ago",
      acknowledged: false,
    },
    {
      id: 4,
      type: "warning",
      title: "Low Battery on Sensor Node SN-02",
      location: "South Greenhouse",
      message: "Telemetry reports battery level at 12%. Please replace the 18650 lithium-ion cell soon to prevent data transmission gaps.",
      time: "1 day ago",
      acknowledged: false,
    },
  ]);

  const toggleAcknowledge = (id) => {
    setAlerts(
      alerts.map((alert) =>
        alert.id === id ? { ...alert, acknowledged: !alert.acknowledged } : alert
      )
    );
  };

  const activeAlertsCount = alerts.filter((a) => !a.acknowledged).length;

  return (
    <>

      <div className="container mt-4 text-start">
        {/* Back Button */}
        <button
          className="btn btn-outline-success mb-4 d-inline-flex align-items-center back-btn"
          onClick={() => navigate("/dashboard")}
        >
          <span className="me-2 back-btn-icon">←</span>
          <span>Back to Dashboard</span>
        </button>

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="text-success fw-bold m-0">🚨 Alerts & Notifications</h2>
          <span className="badge bg-danger p-2 fs-6">
            {activeAlertsCount} Active Warning{activeAlertsCount !== 1 ? "s" : ""}
          </span>
        </div>

        <div className="card shadow border-0 p-4 mb-4">
          <h5 className="fw-bold text-success mb-3">📱 Alert Delivery</h5>
          <div className="row g-3">
            <div className="col-md-6">
              <div className="border rounded p-3">
                <h6 className="fw-bold">Mobile Number</h6>
                <p className="mb-1">+91 7670927688</p>
                <small className="text-muted">SMS alerts enabled</small>
              </div>
            </div>
            <div className="col-md-6">
              <div className="border rounded p-3">
                <h6 className="fw-bold">Email</h6>
                <p className="mb-1">v.avinash1562@gmail.com</p>
                <small className="text-muted">Email alerts enabled</small>
              </div>
            </div>
          </div>
        </div>

        {/* Alerts List */}
        <div className="card shadow border-0 p-4">
          {alerts.length === 0 ? (
            <div className="text-center py-5 text-muted">
              <h4>🎉 All clear!</h4>
              <p>No active alerts or warnings for your farm currently.</p>
            </div>
          ) : (
            <div className="row g-3">
              {alerts.map((alert) => (
                <div key={alert.id} className="col-12">
                  <div 
                    className={`card border-0 border-start border-4 p-3 shadow-sm ${
                      alert.acknowledged 
                        ? "bg-light border-secondary opacity-75" 
                        : alert.type === "critical"
                        ? "bg-danger-subtle border-danger"
                        : alert.type === "warning"
                        ? "bg-warning-subtle border-warning"
                        : "bg-info-subtle border-info"
                    }`}
                  >
                    <div className="card-body p-0">
                      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center mb-2">
                        <div>
                          <span 
                            className={`badge me-2 mb-1 mb-sm-0 ${
                              alert.type === "critical" 
                                ? "bg-danger text-white" 
                                : alert.type === "warning" 
                                ? "bg-warning text-dark" 
                                : "bg-info text-dark"
                            }`}
                          >
                            {alert.type.toUpperCase()}
                          </span>
                          <span className="small text-muted font-monospace">{alert.location}</span>
                        </div>
                        <span className="text-muted small">{alert.time}</span>
                      </div>
                      
                      <h5 className={`fw-bold mb-2 ${alert.acknowledged ? "text-muted text-decoration-line-through" : "text-dark"}`}>
                        {alert.title}
                      </h5>
                      <p className="card-text text-secondary small mb-3">{alert.message}</p>
                      
                      <button 
                        className={`btn btn-sm ${alert.acknowledged ? "btn-outline-secondary" : "btn-success"}`}
                        onClick={() => toggleAcknowledge(alert.id)}
                      >
                        {alert.acknowledged ? "Mark Active" : "Acknowledge Alert"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Alerts;
