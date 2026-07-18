import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function SensorData() {
  const navigate = useNavigate();

  // Mock telemetry data from field sensor nodes
  const [nodes, setNodes] = useState([
    {
      id: "SN-01",
      name: "North Field (Wheat)",
      status: "Active",
      soilMoisture: "42%",
      soilTemp: "22°C",
      ph: "6.5",
      npk: { n: "48 mg/kg", p: "18 mg/kg", k: "85 mg/kg" },
      lastUpdate: "3 mins ago",
    },
    {
      id: "SN-02",
      name: "South Greenhouse (Tomatoes)",
      status: "Active",
      soilMoisture: "58%",
      soilTemp: "24°C",
      ph: "6.2",
      npk: { n: "55 mg/kg", p: "22 mg/kg", k: "90 mg/kg" },
      lastUpdate: "1 min ago",
    },
    {
      id: "SN-03",
      name: "East Orchard (Apples)",
      status: "Attention Required",
      soilMoisture: "28%", // Too dry
      soilTemp: "25°C",
      ph: "5.8", // Slightly low pH
      npk: { n: "30 mg/kg", p: "12 mg/kg", k: "65 mg/kg" }, // Low Nitrogen
      lastUpdate: "5 mins ago",
    },
  ]);

  useEffect(() => {
  const interval = setInterval(() => {
    setNodes((prev) =>
      prev.map((node) => ({
        ...node,
        soilMoisture: `${Math.floor(Math.random() * 31) + 30}%`,
        soilTemp: `${Math.floor(Math.random() * 8) + 20}°C`,
        ph: (Math.random() * 1.2 + 5.8).toFixed(1),
        status: Math.random() > 0.2 ? "Active" : "Attention Required",
        lastUpdate: "Just now",
        npk: {
          n: `${Math.floor(Math.random() * 30) + 30} mg/kg`,
          p: `${Math.floor(Math.random() * 15) + 10} mg/kg`,
          k: `${Math.floor(Math.random() * 30) + 60} mg/kg`,
        },
      }))
    );
  }, 5000);

  return () => clearInterval(interval);
}, []);

  return (
    <>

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
          <h2 className="text-success fw-bold m-0">🌱 IoT Sensor Node Analytics</h2>
          <span className="badge bg-success p-2">System Status: Nominal</span>
        </div>

        {/* Telemetry Summary Cards */}
        <div className="row mb-4">
          <div className="col-md-3">
            <div className="card shadow border-0 p-3 bg-light">
              <div className="text-muted small">Total Nodes</div>
              <div className="fs-3 fw-bold text-success">3 Deployed</div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow border-0 p-3 bg-light">
              <div className="text-muted small">Avg. Soil Moisture</div>
              <div className="fs-3 fw-bold text-primary">42.6% (Healthy)</div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow border-0 p-3 bg-light">
              <div className="text-muted small">Optimal pH Target</div>
              <div className="fs-3 fw-bold text-warning">6.0 - 6.8</div>
            </div>
          </div>
          <div className="col-md-3">
            <div className="card shadow border-0 p-3 bg-light">
              <div className="text-muted small">Telemetry Status</div>
              <div className="fs-3 fw-bold text-success">100% Online</div>
            </div>
          </div>
        </div>

        {/* Nodes Detail List */}
        <div className="card shadow border-0 p-4 mb-4">
          <h4 className="card-title text-success mb-4 fw-bold">Field Node Status</h4>
          
          <div className="table-responsive">
            <table className="table table-hover align-middle">
              <thead className="table-light text-secondary">
                <tr>
                  <th>Node ID</th>
                  <th>Location & Crop</th>
                  <th>Status</th>
                  <th>Soil Moisture</th>
                  <th>Soil Temp</th>
                  <th>pH Level</th>
                  <th>NPK Nutrients (N-P-K)</th>
                  <th>Last Telemetry</th>
                </tr>
              </thead>
              <tbody>
                {nodes.map((node) => (
                  <tr key={node.id}>
                    <td>
                      <span className="font-monospace fw-bold">{node.id}</span>
                    </td>
                    <td>
                      <div className="fw-semibold">{node.name}</div>
                    </td>
                    <td>
                      <span 
                        className={`badge ${
                          node.status === "Active" ? "bg-success-subtle text-success" : "bg-danger-subtle text-danger"
                        }`}
                      >
                        {node.status}
                      </span>
                    </td>
                    <td>
                      <span className={node.soilMoisture === "28%" ? "text-danger fw-bold" : "text-dark fw-semibold"}>
                        {node.soilMoisture}
                      </span>
                      {node.soilMoisture === "28%" && <span className="small text-danger ms-1">(Dry)</span>}
                    </td>
                    <td>{node.soilTemp}</td>
                    <td>
                      <span className="badge bg-secondary">{node.ph}</span>
                    </td>
                    <td>
                      <div className="small">
                        <span className="badge bg-primary-subtle text-primary me-1">N: {node.npk.n}</span>
                        <span className="badge bg-info-subtle text-info me-1">P: {node.npk.p}</span>
                        <span className="badge bg-warning-subtle text-warning">K: {node.npk.k}</span>
                      </div>
                    </td>
                    <td className="text-muted small">{node.lastUpdate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Environmental Warnings & Soil Insights */}
        <div className="row">
          <div className="col-md-6 mb-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4 className="card-title text-success mb-3 fw-bold">⚠️ Smart Recommendations</h4>
              <div className="alert alert-warning border-0">
                <h5 className="alert-heading fw-bold">Water Depletion in East Orchard</h5>
                <p className="mb-0 small">
                  Node <strong>SN-03</strong> reports soil moisture of <strong>28%</strong>, which is below the 35% wilting threshold for Apple Trees. 
                  Irrigation in the eastern grid should be triggered for 45 minutes.
                </p>
              </div>
              <div className="alert alert-info border-0 mb-0">
                <h5 className="alert-heading fw-bold">NPK Nutrient Update</h5>
                <p className="mb-0 small">
                  Nitrogen level in <strong>SN-03</strong> is low (30 mg/kg). We recommend applying a light dosage of nitrogen-based fertilizer during the next scheduled irrigation.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-6 mb-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4 className="card-title text-success mb-3 fw-bold">📊 Nutrient Balance Analysis</h4>
              <p className="text-muted small mb-3">
                NPK ratios indicate the proportion of Nitrogen (growth), Phosphorus (roots/blooms), and Potassium (resilience) present in the soil.
              </p>
              
              <div className="mb-3">
                <div className="d-flex justify-content-between small mb-1">
                  <span>Nitrogen (Target: 50 mg/kg)</span>
                  <span className="fw-semibold">Average: 44.3 mg/kg</span>
                </div>
                <div className="progress" style={{ height: "8px" }}>
                  <div className="progress-bar bg-primary" style={{ width: "88%" }}></div>
                </div>
              </div>

              <div className="mb-3">
                <div className="d-flex justify-content-between small mb-1">
                  <span>Phosphorus (Target: 20 mg/kg)</span>
                  <span className="fw-semibold">Average: 17.3 mg/kg</span>
                </div>
                <div className="progress" style={{ height: "8px" }}>
                  <div className="progress-bar bg-info" style={{ width: "86%" }}></div>
                </div>
              </div>

              <div className="mb-0">
                <div className="d-flex justify-content-between small mb-1">
                  <span>Potassium (Target: 80 mg/kg)</span>
                  <span className="fw-semibold">Average: 80 mg/kg</span>
                </div>
                <div className="progress" style={{ height: "8px" }}>
                  <div className="progress-bar bg-warning" style={{ width: "100%" }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
}

export default SensorData;
