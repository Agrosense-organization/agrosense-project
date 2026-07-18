import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Recommendations() {
  const navigate = useNavigate();

  const [cropRecommendations, setCropRecommendations] = useState([

    {
      id: 1,
      crop: "🌾 Wheat",
      suitability: "Highly Suitable (94%)",
      reason: "Current weather temperature (29°C) and neutral soil pH (6.5) are ideal for early-stage Wheat growth.",
      action: "Prepare soil for the next sowing cycle.",
    },
    {
      id: 2,
      crop: "🍅 Tomatoes",
      suitability: "Suitable (88%)",
      reason: "High soil moisture (58%) in the South Greenhouse meets Tomato water retention requirements perfectly.",
      action: "Monitor for early signs of leaf blight due to high humidity.",
    },
    {
      id: 3,
      crop: "🌽 Maize",
      suitability: "Moderate (72%)",
      reason: "Maize can grow, but soil nitrogen levels in East Orchard must be amended before planting.",
      action: "Apply nitrogen-based compost to achieve 15% growth efficiency increase.",
    },
  ]);

 const [maintenanceRecommendations, setMaintenanceRecommendations] = useState([
    {
      category: "💦 Irrigation",
      title: "Activate Orchard Drip Grid",
      priority: "High",
      details: "Soil moisture in Node SN-03 is critically low (28%). Initiate a 45-minute drip irrigation cycle.",
      timestamp: "Immediate Action Required",
    },
    {
      category: "🧪 Fertilization",
      title: "Nitrogen Boost (SN-03)",
      priority: "Medium",
      details: "Apply Nitrogen fertilizer (45 mg/kg target) to North Field and East Orchard to optimize soil quality.",
      timestamp: "Schedule within 48 hours",
    },
    {
      category: "🛡️ Crop Protection",
      title: "Pesticide Spraying Window",
      priority: "Low",
      details: "Wind speeds will fall below 10 km/h tomorrow between 6:00 AM and 9:00 AM, providing the perfect spraying window.",
      timestamp: "Tomorrow Morning",
    },
  ]);

  const [aiStatus, setAiStatus] = useState("AI Agronomist Online");

  useEffect(() => {
  const interval = setInterval(() => {

    setAiStatus(Math.random() > 0.1 ? "AI Agronomist Online" : "Analyzing...");

    setCropRecommendations(prev =>
      prev.map(crop => ({
        ...crop,
        suitability:
          Math.floor(Math.random() * 25) + 70 + "%"
      }))
    );

    setMaintenanceRecommendations(prev =>
      prev.map(item => ({
        ...item,
        priority: ["High", "Medium", "Low"][
          Math.floor(Math.random() * 3)
        ]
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
          <h2 className="text-success fw-bold m-0">💡 Crop & Field Recommendations</h2>
          <span className="badge bg-success p-2">AI Agronomist Online</span>
        </div>

        {/* Section 1: Crop Suitability */}
        <div className="card shadow border-0 p-4 mb-4">
          <h4 className="card-title text-success mb-4 fw-bold">🎯 Crop Suitability Analysis</h4>
          <div className="row">
            {cropRecommendations.map((rec) => (
              <div key={rec.id} className="col-md-4 mb-3">
                <div className="card h-100 border-0 bg-light p-3">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="fw-bold m-0">{rec.crop}</h5>
                    <span className="badge bg-success-subtle text-success">{rec.suitability}</span>
                  </div>
                  <p className="text-secondary small mb-3">{rec.reason}</p>
                  <div className="mt-auto">
                    <div className="small fw-semibold text-success">Recommended Action:</div>
                    <div className="small text-muted">{rec.action}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 2: Farm Actions & Maintenance */}
        <div className="card shadow border-0 p-4 mb-4">
          <h4 className="card-title text-success mb-4 fw-bold">🚜 Pending Field Actions</h4>
          <div className="list-group list-group-flush">
            {maintenanceRecommendations.map((item, index) => (
              <div key={index} className="list-group-item px-0 py-3 border-bottom">
                <div className="row align-items-center">
                  <div className="col-md-2 mb-2 mb-md-0">
                    <span className="badge bg-success text-white p-2 w-100">{item.category}</span>
                  </div>
                  <div className="col-md-7">
                    <h5 className="fw-bold text-dark mb-1">{item.title}</h5>
                    <p className="text-muted small mb-0">{item.details}</p>
                  </div>
                  <div className="col-md-3 text-md-end">
                    <span 
                      className={`badge p-2 mb-1 d-inline-block ${
                        item.priority === "High" 
                          ? "bg-danger text-white" 
                          : item.priority === "Medium" 
                          ? "bg-warning text-dark" 
                          : "bg-info text-dark"
                      }`}
                    >
                      {item.priority} Priority
                    </span>
                    <div className="small text-muted font-monospace">{item.timestamp}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Recommendations;
