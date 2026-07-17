import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";

function Weather() {
  const navigate = useNavigate();

const [currentWeatherData, setCurrentWeatherData] = useState({
  temp: 29,
  condition: "Partly Cloudy",
  humidity: 68,
  wind: "14 km/h (NE)",
  rainProb: 15,
  soilMoisture: 42,
  uvIndex: 5,
});
 useEffect(() => {
  const conditions = ["Sunny", "Partly Cloudy", "Cloudy", "Light Rain"];

  const interval = setInterval(() => {
    setCurrentWeatherData({
      temp: Math.floor(Math.random() * 8) + 25,
      condition: conditions[Math.floor(Math.random() * conditions.length)],
      humidity: Math.floor(Math.random() * 21) + 60,
      wind: `${Math.floor(Math.random() * 10) + 10} km/h (NE)`,
      rainProb: Math.floor(Math.random() * 40),
      soilMoisture: Math.floor(Math.random() * 21) + 35,
      uvIndex: Math.floor(Math.random() * 6) + 3,
    });
  }, 5000);

  return () => clearInterval(interval);
}, []);

   const forecastData = [
    { day: "Tomorrow", temp: "30°C / 24°C", condition: "Sunny", icon: "☀️" },
    { day: "Thursday", temp: "28°C / 23°C", condition: "Scattered Showers", icon: "🌦️" },
    { day: "Friday", temp: "27°C / 22°C", condition: "Thunderstorms", icon: "⛈️" },
    { day: "Saturday", temp: "29°C / 24°C", condition: "Partly Cloudy", icon: "⛅" },
    { day: "Sunday", temp: "31°C / 25°C", condition: "Sunny", icon: "☀️" },
  ];

  const agriculturalTips = [
    {
      title: "🚜 Harvesting Alert",
      text: "Conditions are optimal for harvesting tomorrow. Take advantage of the dry day before rain is expected on Thursday.",
      type: "success",
    },
    {
      title: "💦 Smart Irrigation",
      text: "Given the high rain probability (65%) on Friday, consider reducing your scheduled irrigation by 40% starting tomorrow evening to save water.",
      type: "info",
    },
    {
      title: "🧪 Pesticide Application",
      text: "Wind speeds are currently 14 km/h. Avoid chemical spraying if winds exceed 15 km/h to prevent spray drift.",
      type: "warning",
    },
  ];

  return (
    <>

      <div className="container mt-4 text-start">
        {/* Back Button */}
        <button 
          className="btn btn-outline-success mb-4 d-inline-flex align-items-center"
          onClick={() => navigate("/dashboard")}
        >
          ← Back to Dashboard
        </button>

        <div className="row">
          {/* Current Weather Card */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow border-0 text-white bg-success p-4 h-100 position-relative overflow-hidden">
              <div 
                className="position-absolute" 
                style={{ right: "-20px", bottom: "-20px", fontSize: "140px", opacity: 0.2 }}
              >
                ⛅
              </div>
              <div className="card-body">
                <span className="badge bg-white text-success mb-2 fw-semibold">Current Conditions</span>
                <h1 className="display-3 text-white fw-bold mb-0">{currentWeatherData.temp}</h1>
                <h3 className="card-title text-white opacity-90">{currentWeatherData.condition}</h3>
                <p className="card-text mb-4">AgroSense Smart Station #1 • Updated 5 mins ago</p>

                <hr className="bg-white opacity-25" />

                <div className="row text-center mt-3">
                  <div className="col-4">
                    <div className="small opacity-75">Humidity</div>
                    <div className="fs-5 fw-bold">{currentWeatherData.humidity}</div>
                  </div>
                  <div className="col-4">
                    <div className="small opacity-75">Wind</div>
                    <div className="fs-5 fw-bold">{currentWeatherData.wind}</div>
                  </div>
                  <div className="col-4">
                    <div className="small opacity-75">Rain Prob.</div>
                    <div className="fs-5 fw-bold">{currentWeatherData.rainProb}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Farm-Specific Soil and UV conditions */}
          <div className="col-lg-6 mb-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4 className="card-title text-success mb-4 fw-bold">🌱 Farm Soil & UV Metrics</h4>
              <div className="row g-3">
                <div className="col-sm-6">
                  <div className="p-3 border rounded bg-light">
                    <div className="text-muted small">Soil Moisture (Average)</div>
                    <div className="fs-4 fw-bold text-dark mt-1">{currentWeatherData.soilMoisture}</div>
                    <div className="progress mt-2" style={{ height: "6px" }}>
                      <div className="progress-bar bg-success" style={{ width: "42%" }}></div>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="p-3 border rounded bg-light">
                    <div className="text-muted small">UV Exposure Index</div>
                    <div className="fs-4 fw-bold text-dark mt-1">{currentWeatherData.uvIndex}</div>
                    <div className="progress mt-2" style={{ height: "6px" }}>
                      <div className="progress-bar bg-warning" style={{ width: "50%" }}></div>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="p-3 border rounded bg-light">
                    <div className="text-muted small">Evapotranspiration Rate</div>
                    <div className="fs-5 fw-semibold text-dark mt-1">4.2 mm/day (Normal)</div>
                    <p className="small text-muted mt-1 mb-0">Indicates the rate at which water is lost from soil and plants.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 5-Day Forecast */}
        <div className="card shadow border-0 p-4 mb-4">
          <h4 className="card-title text-success mb-4 fw-bold">📅 5-Day Agricultural Forecast</h4>
          <div className="row text-center g-2">
            {forecastData.map((f, i) => (
              <div key={i} className="col">
                <div className="p-3 border rounded bg-light h-100 d-flex flex-column justify-content-between align-items-center">
                  <div className="fw-semibold text-muted small">{f.day}</div>
                  <div className="fs-2 my-2">{f.icon}</div>
                  <div className="fw-bold text-dark">{f.temp}</div>
                  <div className="small text-muted mt-1">{f.condition}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Agricultural Recommendations */}
        <div className="card shadow border-0 p-4 mb-4">
          <h4 className="card-title text-success mb-4 fw-bold">💡 AI Crop & Field Actions</h4>
          <div className="row">
            {agriculturalTips.map((tip, i) => (
              <div key={i} className="col-md-4 mb-3">
                <div className={`card h-100 border-${tip.type} bg-light`}>
                  <div className="card-body">
                    <h5 className={`card-title text-${tip.type} fw-bold`}>{tip.title}</h5>
                    <p className="card-text text-secondary small">{tip.text}</p>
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

export default Weather;
