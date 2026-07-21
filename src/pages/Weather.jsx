import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getWeather, getWeatherForecast } from "../services/api";

const getWeatherVisual = (condition) => {
  switch (condition) {
    case "Sunny":
      return { icon: "☀️", glow: "#ffd54f", bg: "linear-gradient(135deg, #ffec9c 0%, #ffb703 100%)", label: "Clear sky" };
    case "Partly Cloudy":
      return { icon: "⛅", glow: "#90caf9", bg: "linear-gradient(135deg, #d7f3ff 0%, #64b5f6 100%)", label: "Mixed clouds" };
    case "Cloudy":
      return { icon: "☁️", glow: "#b0bec5", bg: "linear-gradient(135deg, #e5e7eb 0%, #90a4ae 100%)", label: "Overcast" };
    case "Light Rain":
    case "Scattered Showers":
      return { icon: "🌦️", glow: "#64b5f6", bg: "linear-gradient(135deg, #cfe8ff 0%, #4f83cc 100%)", label: "Light rain" };
    case "Thunderstorms":
      return { icon: "⛈️", glow: "#9fa8da", bg: "linear-gradient(135deg, #c5cae9 0%, #5c6bc0 100%)", label: "Stormy" };
    default:
      return { icon: "🌤️", glow: "#9ccc65", bg: "linear-gradient(135deg, #e8f5e9 0%, #66bb6a 100%)", label: "Stable" };
  }
};

function Weather() {
  const navigate = useNavigate();

  const [currentWeatherData, setCurrentWeatherData] = useState({
    temp: 0,
    condition: "Loading...",
    humidity: 0,
    wind: "Loading...",
    rainProb: 0,
    soilMoisture: 0,
    uvIndex: 0,
    evapotranspiration: 4.2
  });

  const [forecastData, setForecastData] = useState([]);

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const [current, forecast] = await Promise.all([
          getWeather(),
          getWeatherForecast()
        ]);
        setCurrentWeatherData(current);
        setForecastData(forecast);
      } catch (err) {
        console.error("Failed to fetch weather data:", err);
      }
    };

    fetchWeather(); // Initial load
    const interval = setInterval(fetchWeather, 5000); // Poll every 5s
    return () => clearInterval(interval);
  }, []);

  const weatherVisual = getWeatherVisual(currentWeatherData.condition);

  const agriculturalTips = [
    {
      title: "🚜 Harvesting Alert",
      text: "Conditions are optimal for harvesting tomorrow. Take advantage of the dry day before rain is expected.",
      type: "success",
    },
    {
      title: "💦 Smart Irrigation",
      text: `Given the rain probability (${currentWeatherData.rainProb}%), consider adjusting your scheduled irrigation.`,
      type: "info",
    },
    {
      title: "🧪 Pesticide Application",
      text: `Wind speeds are currently ${currentWeatherData.wind}. Avoid chemical spraying if winds exceed 15 km/h to prevent spray drift.`,
      type: "warning",
    },
  ];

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

        <div className="row">
          {/* Current Weather Card */}
          <div className="col-lg-6 mb-4">
            <div
              className="card shadow border-0 text-white p-4 h-100 position-relative overflow-hidden"
              style={{ background: weatherVisual.bg }}
            >
              <div
                className="position-absolute"
                style={{ right: "-20px", bottom: "-20px", fontSize: "140px", opacity: 0.25, textShadow: `0 0 24px ${weatherVisual.glow}` }}
              >
                {weatherVisual.icon}
              </div>
              <div className="card-body">
                <span className="badge bg-white text-success mb-2 fw-semibold">Current Conditions</span>
                <h1 className="display-3 text-white fw-bold mb-0">{currentWeatherData.temp}°C</h1>
                <h3 className="card-title text-white opacity-90">{currentWeatherData.condition}</h3>
                <p className="card-text mb-4">AgroSense Smart Station #1 • Live Telemetry • {weatherVisual.label}</p>

                <hr className="bg-white opacity-25" />

                <div className="row text-center mt-3">
                  <div className="col-4">
                    <div className="small opacity-75">Humidity</div>
                    <div className="fs-5 fw-bold">{currentWeatherData.humidity}%</div>
                  </div>
                  <div className="col-4">
                    <div className="small opacity-75">Wind</div>
                    <div className="fs-5 fw-bold">{currentWeatherData.wind}</div>
                  </div>
                  <div className="col-4">
                    <div className="small opacity-75">Rain Prob.</div>
                    <div className="fs-5 fw-bold">{currentWeatherData.rainProb}%</div>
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
                    <div className="fs-4 fw-bold text-dark mt-1">{currentWeatherData.soilMoisture}%</div>
                    <div className="progress mt-2" style={{ height: "6px" }}>
                      <div className="progress-bar bg-success" style={{ width: `${currentWeatherData.soilMoisture}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="p-3 border rounded bg-light">
                    <div className="text-muted small">UV Exposure Index</div>
                    <div className="fs-4 fw-bold text-dark mt-1">{currentWeatherData.uvIndex}</div>
                    <div className="progress mt-2" style={{ height: "6px" }}>
                      <div className="progress-bar bg-warning" style={{ width: `${(currentWeatherData.uvIndex / 11) * 100}%` }}></div>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="p-3 border rounded bg-light">
                    <div className="text-muted small">Evapotranspiration Rate</div>
                    <div className="fs-5 fw-semibold text-dark mt-1">{currentWeatherData.evapotranspiration} mm/day (Normal)</div>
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
          {forecastData.length > 0 ? (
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
          ) : (
            <div className="text-center text-muted p-3">Loading forecast...</div>
          )}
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
