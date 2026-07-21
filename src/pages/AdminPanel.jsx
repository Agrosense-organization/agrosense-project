import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUsers,
  FaChartBar,
  FaBell,
  FaMicrochip,
  FaCog,
  FaTrash,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTimesCircle,
  FaSyncAlt,
  FaThermometerHalf,
  FaTint,
  FaSeedling,
  FaClipboardList,
  FaArrowUp,
  FaArrowDown,
  FaEye,
  FaSearch,
  FaChevronDown,
} from "react-icons/fa";
import { getAdminMetrics, getAdminUsers, deleteAdminUser, getAdminLogs, getSensors } from "../services/api";
import "./AdminPanel.css";

/* ─── Animated Counter Hook ─── */
function useAnimatedValue(target, duration = 600) {
  const [value, setValue] = useState(0);
  const prev = useRef(0);

  useEffect(() => {
    const start = prev.current;
    const diff = target - start;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(start + diff * eased));
      if (progress < 1) requestAnimationFrame(step);
      else prev.current = target;
    };

    requestAnimationFrame(step);
  }, [target, duration]);

  return value;
}

function AdminPanel() {
  const navigate = useNavigate();
  const [toast, setToast] = useState("");
  const [userSearch, setUserSearch] = useState("");
  const [expandedSensor, setExpandedSensor] = useState(null);

  // ─── Backend Data States ───
  const [metrics, setMetrics] = useState({
    temperature: 0,
    soilMoisture: 0,
    humidity: 0,
    activeAlerts: 0,
    totalSensors: 0,
    onlineSensors: 0,
    totalUsers: 0,
    dataPoints: 0,
    uptime: "0.0",
  });
  const [users, setUsers] = useState([]);
  const [sensors, setSensors] = useState([]);
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        const [metricData, userData, sensorData, logData] = await Promise.all([
          getAdminMetrics(),
          getAdminUsers(),
          getSensors(),
          getAdminLogs()
        ]);
        setMetrics(metricData);
        setUsers(userData);
        setSensors(sensorData);
        setLogs(logData);
      } catch (err) {
        console.error("Failed to load admin data", err);
      }
    };

    fetchAdminData();
    const interval = setInterval(fetchAdminData, 5000); // Live poll
    return () => clearInterval(interval);
  }, []);

  const animatedUsers = useAnimatedValue(metrics.totalUsers);
  const animatedSensors = useAnimatedValue(metrics.onlineSensors);
  const animatedAlerts = useAnimatedValue(metrics.activeAlerts);
  const animatedDataPoints = useAnimatedValue(metrics.dataPoints, 900);

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
      u.email.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleDeleteUser = async (id) => {
    try {
      await deleteAdminUser(id);
      setUsers((prev) => prev.filter((u) => u.id !== id));
      showToast("User removed successfully");
    } catch (err) {
      console.error("Failed to delete user", err);
    }
  };

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2800);
  };

  const getRoleClass = (role) => role.toLowerCase();

  const getLogIcon = (type) => {
    if (type === "warning") return <FaExclamationTriangle />;
    if (type === "error") return <FaTimesCircle />;
    return <FaCheckCircle />;
  };

  return (
    <div className="admin-page text-start">
      {/* Toast */}
      {toast && <div className="admin-toast">✅ {toast}</div>}

      {/* Back Button */}
      <button className="admin-back-btn" onClick={() => navigate("/dashboard")}>
        ← Back to Dashboard
      </button>

      {/* Header */}
      <div className="admin-header">
        <div>
          <h2>🛡️ Admin Control Center</h2>
          <p>Manage users, sensors, and platform configuration</p>
        </div>
        <div className="uptime-badge">
          <FaSyncAlt style={{ animation: "spin 3s linear infinite" }} />
          System Uptime: {metrics.uptime}%
        </div>
      </div>

      {/* ─── Stat Cards ─── */}
      <div className="stat-cards-row">
        <div className="glass-card stat-card green">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div className="stat-icon"><FaUsers /></div>
            <div style={{ flex: 1 }}>
              <div className="stat-label">Total Users</div>
              <div className="stat-value">{animatedUsers}</div>
            </div>
            <span className="stat-trend up"><FaArrowUp style={{ fontSize: "0.6rem" }} /> 12%</span>
          </div>
        </div>

        <div className="glass-card stat-card blue">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div className="stat-icon"><FaMicrochip /></div>
            <div style={{ flex: 1 }}>
              <div className="stat-label">Sensors Online</div>
              <div className="stat-value">{animatedSensors}/{metrics.totalSensors}</div>
            </div>
            <span className="stat-trend up"><FaArrowUp style={{ fontSize: "0.6rem" }} /> Active</span>
          </div>
        </div>

        <div className="glass-card stat-card amber">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div className="stat-icon"><FaBell /></div>
            <div style={{ flex: 1 }}>
              <div className="stat-label">Active Alerts</div>
              <div className="stat-value">{animatedAlerts}</div>
            </div>
            <span className={`stat-trend ${metrics.activeAlerts > 0 ? "down" : "up"}`}>
              {metrics.activeAlerts > 0 ? <><FaArrowUp style={{ fontSize: "0.6rem" }} /> Alert</> : <><FaArrowDown style={{ fontSize: "0.6rem" }} /> Clear</>}
            </span>
          </div>
        </div>

        <div className="glass-card stat-card purple">
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div className="stat-icon"><FaChartBar /></div>
            <div style={{ flex: 1 }}>
              <div className="stat-label">Data Points</div>
              <div className="stat-value">{animatedDataPoints.toLocaleString()}</div>
            </div>
            <span className="stat-trend up"><FaArrowUp style={{ fontSize: "0.6rem" }} /> Live</span>
          </div>
        </div>
      </div>

      {/* ─── Live Telemetry Gauges ─── */}
      <div className="glass-card telemetry-section">
        <h5><FaThermometerHalf style={{ color: "#f87171" }} /> Live Telemetry Overview</h5>
        <div className="gauge-grid">
          <div className="gauge-item">
            <div className="gauge-label">🌡️ Temperature</div>
            <div className="gauge-value temp">{metrics.temperature}°C</div>
            <div className="gauge-bar-track">
              <div className="gauge-bar-fill temp" style={{ width: `${(metrics.temperature / 40) * 100}%` }}></div>
            </div>
            <div className="gauge-range"><span>0°C</span><span>40°C</span></div>
          </div>

          <div className="gauge-item">
            <div className="gauge-label"><FaTint /> Soil Moisture</div>
            <div className="gauge-value moisture">{metrics.soilMoisture}%</div>
            <div className="gauge-bar-track">
              <div className="gauge-bar-fill moisture" style={{ width: `${metrics.soilMoisture}%` }}></div>
            </div>
            <div className="gauge-range"><span>0%</span><span>100%</span></div>
          </div>

          <div className="gauge-item">
            <div className="gauge-label"><FaSeedling /> Humidity</div>
            <div className="gauge-value humidity">{metrics.humidity}%</div>
            <div className="gauge-bar-track">
              <div className="gauge-bar-fill humidity" style={{ width: `${metrics.humidity}%` }}></div>
            </div>
            <div className="gauge-range"><span>0%</span><span>100%</span></div>
          </div>
        </div>
      </div>

      {/* ─── Two Column: Users + Sensors ─── */}
      <div className="admin-two-col">
        {/* User Management */}
        <div className="glass-card admin-table-card">
          <div className="table-header">
            <h5><FaUsers style={{ color: "#4ade80" }} /> User Management</h5>
            <span className="count-badge green">{filteredUsers.length} users</span>
          </div>

          {/* Search bar */}
          <div style={{ position: "relative", marginBottom: 14 }}>
            <FaSearch style={{ position: "absolute", left: 12, top: 11, color: "#5a755a", fontSize: "0.8rem" }} />
            <input
              type="text"
              placeholder="Search users..."
              value={userSearch}
              onChange={(e) => setUserSearch(e.target.value)}
              style={{
                width: "100%",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 10,
                padding: "9px 14px 9px 34px",
                color: "#c5d5c5",
                fontSize: "0.83rem",
                outline: "none",
              }}
            />
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Role</th>
                <th>Status</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: "#e0e8e0" }}>{user.name}</div>
                    <div style={{ fontSize: "0.72rem", color: "#6b8a6b" }}>{user.email}</div>
                  </td>
                  <td><span className={`role-badge ${getRoleClass(user.role)}`}>{user.role}</span></td>
                  <td>
                    <span className={`status-pill ${user.status.toLowerCase()}`}>
                      <span className={`status-dot ${user.status === "Active" ? "green" : "gray"}`}></span>
                      {user.status}
                    </span>
                  </td>
                  <td style={{ color: "#6b8a6b", fontSize: "0.78rem" }}>{user.lastLogin}</td>
                  <td>
                    <div style={{ display: "flex", gap: 6 }}>
                      <button className="action-btn edit" title="View user"><FaEye /></button>
                      <button className="action-btn" title="Remove user" onClick={() => handleDeleteUser(user.id)}><FaTrash /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr><td colSpan={5} style={{ textAlign: "center", color: "#5a755a", padding: 24 }}>No users found</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Sensor Nodes */}
        <div className="glass-card admin-table-card">
          <div className="table-header">
            <h5><FaMicrochip style={{ color: "#60a5fa" }} /> Sensor Nodes</h5>
            <span className="count-badge blue">{sensors.length} deployed</span>
          </div>

          <table className="admin-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Location</th>
                <th>Status</th>
                <th>Battery</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {sensors.map((sensor) => (
                <React.Fragment key={sensor.id}>
                  <tr
                    style={{ cursor: "pointer" }}
                    onClick={() => setExpandedSensor(expandedSensor === sensor.id ? null : sensor.id)}
                  >
                    <td style={{ fontWeight: 600, color: "#e0e8e0" }}>{sensor.id}</td>
                    <td style={{ fontSize: "0.78rem" }}>{sensor.name}</td>
                    <td>
                      <span className={`status-pill ${sensor.status.toLowerCase()}`}>
                        <span className={`status-dot ${sensor.status === "Online" || sensor.status === "Active" ? "green" : "red"}`}></span>
                        {sensor.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div className="battery-bar-track">
                          <div
                            className="battery-bar-fill"
                            style={{
                              width: `${sensor.battery}%`,
                              background: sensor.battery > 30
                                ? "linear-gradient(90deg, #4ade80, #16a34a)"
                                : "linear-gradient(90deg, #f87171, #dc2626)",
                            }}
                          ></div>
                        </div>
                        <span style={{ fontSize: "0.72rem", color: "#6b8a6b" }}>{sensor.battery}%</span>
                      </div>
                    </td>
                    <td>
                      <FaChevronDown style={{
                        fontSize: "0.7rem",
                        color: "#5a755a",
                        transition: "transform 0.3s ease",
                        transform: expandedSensor === sensor.id ? "rotate(180deg)" : "rotate(0deg)",
                      }} />
                    </td>
                  </tr>
                  {expandedSensor === sensor.id && (
                    <tr>
                      <td colSpan={5} style={{ padding: "0 14px 14px 14px" }}>
                        <div style={{
                          background: "rgba(255,255,255,0.03)",
                          borderRadius: 10,
                          padding: 14,
                          display: "grid",
                          gridTemplateColumns: "repeat(4, 1fr)",
                          gap: 12,
                          fontSize: "0.78rem",
                          animation: "countUp 0.3s ease",
                        }}>
                          <div>
                            <div style={{ color: "#5a755a", fontSize: "0.68rem", textTransform: "uppercase" }}>Firmware</div>
                            <div style={{ color: "#c5d5c5", fontWeight: 600 }}>{sensor.firmware}</div>
                          </div>
                          <div>
                            <div style={{ color: "#5a755a", fontSize: "0.68rem", textTransform: "uppercase" }}>Last Ping</div>
                            <div style={{ color: "#c5d5c5", fontWeight: 600 }}>{sensor.lastUpdate}</div>
                          </div>
                          <div>
                            <div style={{ color: "#5a755a", fontSize: "0.68rem", textTransform: "uppercase" }}>Readings</div>
                            <div style={{ color: "#c5d5c5", fontWeight: 600 }}>{sensor.readings.toLocaleString()}</div>
                          </div>
                          <div>
                            <div style={{ color: "#5a755a", fontSize: "0.68rem", textTransform: "uppercase" }}>Uptime</div>
                            <div style={{ color: "#c5d5c5", fontWeight: 600 }}>{sensor.uptime}</div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Activity Log ─── */}
      <div className="glass-card log-section">
        <div className="table-header">
          <h5><FaClipboardList style={{ color: "#4ade80" }} /> System Activity Log</h5>
          <span style={{ color: "#5a755a", fontSize: "0.75rem" }}>Live events</span>
        </div>
        {logs.map((log, index) => (
          <div className="log-item" key={index}>
            <div className={`log-icon ${log.type}`}>{getLogIcon(log.type)}</div>
            <div className="log-text">{log.event}</div>
            <div className="log-time">{log.time}</div>
          </div>
        ))}
        {logs.length === 0 && <div className="text-muted small">No recent logs</div>}
      </div>

      {/* ─── Platform Settings ─── */}
      <div className="glass-card settings-section">
        <h5><FaCog style={{ color: "#94a3b8" }} /> Platform Settings</h5>
        <div className="settings-grid">
          <div className="setting-item">
            <label>Telemetry Refresh Interval</label>
            <select className="admin-select">
              <option>5 seconds</option>
              <option>10 seconds</option>
              <option>30 seconds</option>
              <option>1 minute</option>
            </select>
          </div>
          <div className="setting-item">
            <label>Alert Severity Threshold</label>
            <select className="admin-select">
              <option>All Alerts</option>
              <option>Warning + Critical</option>
              <option>Critical Only</option>
            </select>
          </div>
          <div className="setting-item">
            <label>Data Retention Period</label>
            <select className="admin-select">
              <option>30 days</option>
              <option>90 days</option>
              <option>1 year</option>
              <option>Unlimited</option>
            </select>
          </div>
        </div>
        <button className="save-settings-btn" onClick={() => showToast("Settings saved successfully")}>
          Save Settings
        </button>
      </div>
    </div>
  );
}

export default AdminPanel;
