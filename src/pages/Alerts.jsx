import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getCurrentUser } from "../firebase";
import { dispatchAlertNotification, getAlertRecipient } from "../services/alerts";
import { getAlerts, acknowledgeAlert } from "../services/api";
import "./Alerts.css";

function Alerts() {
  const navigate = useNavigate();
  const [recipient, setRecipient] = useState(null);
  const [sentNotifications, setSentNotifications] = useState([]);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const current = getCurrentUser();
    if (!current) {
      navigate("/");
      return;
    }
    setRecipient(getAlertRecipient());

    // Load alerts from backend
    const fetchAlerts = async () => {
      try {
        const data = await getAlerts();
        setAlerts(data);
        setLoading(false);
      } catch (err) {
        console.error("Failed to fetch alerts:", err);
        setLoading(false);
      }
    };

    fetchAlerts();
  }, [navigate]);

  useEffect(() => {
    if (!recipient || alerts.length === 0) return;

    const processNotifications = async () => {
      for (const alert of alerts) {
        if (!alert.acknowledged) {
          const result = await dispatchAlertNotification({
            alertId: alert.id.toString(),
            alertType: alert.type,
            title: alert.title,
            message: alert.message,
            sendAlertNotification: (data) => Promise.resolve(data), // We simulate dispatch locally here or could call the real API again if needed, but dispatchAlertNotification already handles the real api call inside services/alerts.js
          });

          if (result && !sentNotifications.includes(alert.id)) {
            setSentNotifications((prev) => [...prev, alert.id]);
          }
        }
      }
    };

    processNotifications();
  }, [alerts, recipient, sentNotifications]);

  const handleAcknowledge = async (id) => {
    try {
      await acknowledgeAlert(id);
      setAlerts(alerts.map(a => 
        a.id === id ? { ...a, acknowledged: true } : a
      ));
    } catch (err) {
      console.error("Failed to acknowledge alert:", err);
    }
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case "critical": return "🛑";
      case "warning": return "⚠️";
      case "info": return "ℹ️";
      default: return "🔔";
    }
  };

  const getAlertBadgeClass = (type) => {
    switch (type) {
      case "critical": return "bg-danger";
      case "warning": return "bg-warning text-dark";
      case "info": return "bg-info text-dark";
      default: return "bg-secondary";
    }
  };

  const unacknowledgedCount = alerts.filter(a => !a.acknowledged).length;

  return (
    <div className="container mt-4 text-start">
      {/* Back Button */}
      <button 
        className="btn btn-success mb-4 d-inline-flex align-items-center gap-2 shadow-sm"
        onClick={() => navigate("/dashboard")}
      >
        <span>←</span>
        <span>Back to Dashboard</span>
      </button>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="fw-bold text-success m-0">🚨 System Alerts & Diagnostics</h2>
          <p className="text-muted m-0">
            Monitor critical farm events and automated AI responses.
          </p>
        </div>
        {unacknowledgedCount > 0 && (
          <span className="badge bg-danger p-2 fs-6 pulse-alert">
            {unacknowledgedCount} Actionable Alerts
          </span>
        )}
      </div>

      {loading ? (
        <div className="text-center p-5 text-muted">Loading alerts...</div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="card shadow border-0 p-4">
              <h4 className="card-title text-success mb-4 fw-bold">Active Notifications</h4>
              
              {alerts.length === 0 ? (
                <div className="alert alert-success">No active alerts at this time.</div>
              ) : (
                <div className="alert-list">
                  {alerts.map((alert) => (
                    <div 
                      key={alert.id} 
                      className={`alert-card p-4 rounded-3 mb-3 border-start border-4 ${
                        alert.type === "critical" ? "border-danger bg-danger-subtle" :
                        alert.type === "warning" ? "border-warning bg-warning-subtle" :
                        "border-info bg-info-subtle"
                      } ${alert.acknowledged ? "opacity-75" : ""}`}
                    >
                      <div className="d-flex justify-content-between align-items-start mb-2">
                        <div className="d-flex align-items-center gap-2">
                          <span className="fs-4">{getAlertIcon(alert.type)}</span>
                          <h5 className="fw-bold m-0 text-dark">{alert.title}</h5>
                        </div>
                        <span className={`badge ${getAlertBadgeClass(alert.type)}`}>
                          {alert.type.toUpperCase()}
                        </span>
                      </div>
                      
                      <div className="text-muted small fw-semibold mb-2">
                        📍 Location: {alert.location} • 🕒 {alert.time}
                      </div>
                      
                      <p className="text-dark mb-3">{alert.message}</p>
                      
                      <div className="d-flex justify-content-between align-items-center">
                        <div>
                          {sentNotifications.includes(alert.id) && !alert.acknowledged && (
                            <span className="badge bg-success-subtle text-success border border-success me-2">
                              ✓ Auto-notified via SMS/Email
                            </span>
                          )}
                          {alert.acknowledged && (
                            <span className="badge bg-secondary">
                              ✓ Acknowledged
                            </span>
                          )}
                        </div>
                        
                        {!alert.acknowledged && (
                          <button 
                            className="btn btn-sm btn-outline-dark fw-bold px-3"
                            onClick={() => handleAcknowledge(alert.id)}
                          >
                            Acknowledge
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="col-lg-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4 className="card-title text-success mb-4 fw-bold">⚙️ Alert Rules</h4>
              
              <div className="mb-4">
                <h6 className="fw-bold">Critical (Red)</h6>
                <p className="small text-muted mb-1">Triggered when immediate intervention is required to save crops or equipment.</p>
                <ul className="small text-muted ps-3">
                  <li>Soil moisture &lt; 30%</li>
                  <li>Temperature &gt; 45°C or Frost</li>
                </ul>
              </div>

              <div className="mb-4">
                <h6 className="fw-bold">Warning (Yellow)</h6>
                <p className="small text-muted mb-1">Triggered for sub-optimal conditions that will degrade yield over time.</p>
                <ul className="small text-muted ps-3">
                  <li>NPK Nutrient imbalance</li>
                  <li>Sensor battery &lt; 15%</li>
                </ul>
              </div>

              <div>
                <h6 className="fw-bold">Information (Blue)</h6>
                <p className="small text-muted mb-1">System updates, weather advisories, and AI recommendations.</p>
              </div>

              <hr className="my-4"/>

              {recipient ? (
                <div className="bg-light p-3 rounded">
                  <h6 className="fw-bold mb-2">Your Routing Status</h6>
                  <div className="small mb-1">
                    SMS Alerts: 
                    <span className={recipient.settings.smsAlerts ? "text-success fw-bold ms-1" : "text-muted ms-1"}>
                      {recipient.settings.smsAlerts ? "ON" : "OFF"}
                    </span>
                  </div>
                  <div className="small">
                    Email Alerts:
                    <span className={recipient.settings.emailAlerts ? "text-success fw-bold ms-1" : "text-muted ms-1"}>
                      {recipient.settings.emailAlerts ? "ON" : "OFF"}
                    </span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Alerts;
