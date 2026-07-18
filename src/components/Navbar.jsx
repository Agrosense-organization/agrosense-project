import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { useNavigate } from "react-router-dom";
import {
  FaLeaf,
  FaBell,
  FaSearch,
  FaMoon,
  FaSun,
  FaUserCircle,
  FaCloudSun,
  FaThermometerHalf,
  FaRobot,
  FaChartBar,
  FaHistory,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

function Navbar() {
  const navigate = useNavigate();
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  const searchItems = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Weather", path: "/weather" },
    { label: "Sensor Data", path: "/sensor-data" },
    { label: "Recommendations", path: "/recommendations" },
    { label: "Alerts", path: "/alerts" },
    { label: "Profile", path: "/profile" },
    { label: "Admin Panel", path: "/admin" },
  ];

  const filteredItems = searchItems.filter((item) =>
    item.label.toLowerCase().includes(searchValue.toLowerCase())
  );

  useEffect(() => {
    document.body.classList.toggle("dark-theme", isDarkMode);
    return () => document.body.classList.remove("dark-theme");
  }, [isDarkMode]);

  const handleNotifications = () => {
    navigate("/alerts");
  };

  return (
    <nav className="navbar navbar-expand-lg custom-navbar">
      <div className="container-fluid">
        <div
          className="logo-section"
          onClick={() => navigate("/dashboard")}
        >
          <FaLeaf className="logo-icon" />
          <span className="logo-text">AgroSense</span>
        </div>

        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="Search..."
            className="form-control"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
          {searchValue && (
            <div className="search-results">
              {filteredItems.length > 0 ? (
                filteredItems.map((item) => (
                  <button
                    key={item.path}
                    className="search-result-item"
                    onClick={() => {
                      setSearchValue("");
                      navigate(item.path);
                    }}
                  >
                    {item.label}
                  </button>
                ))
              ) : (
                <div className="search-result-item">No results found</div>
              )}
            </div>
          )}
        </div>

        <div className="nav-links">
          <button className="nav-chip" title="Weather" onClick={() => navigate("/weather")}>
            <FaCloudSun className="chip-icon" />
          </button>
          <button className="nav-chip" title="Sensor Data" onClick={() => navigate("/sensor-data")}>
            <FaThermometerHalf className="chip-icon" />
          </button>
          <button className="nav-chip" title="Recommendations" onClick={() => navigate("/recommendations")}>
            <FaRobot className="chip-icon" />
          </button>
          <button className="nav-chip" title="Analytics" onClick={() => navigate("/dashboard")}>
            <FaChartBar className="chip-icon" />
          </button>
          <button className="nav-chip" title="History" onClick={() => navigate("/alerts")}>
            <FaHistory className="chip-icon" />
          </button>
          <div className="settings-menu-wrapper">
            <button
              className="nav-chip"
              title="Settings"
              onClick={() => setShowSettingsMenu((prev) => !prev)}
            >
              <FaCog className="chip-icon" />
            </button>

            {showSettingsMenu && (
              <div className="settings-menu">
                <button
                  className="settings-menu-button"
                  onClick={() => {
                    setShowSettingsMenu(false);
                    navigate("/");
                  }}
                >
                  <FaSignOutAlt className="me-2" /> Logout
                </button>
              </div>
            )}
          </div>
          <span className="version-badge">AgroSense v1.0</span>
        </div>

        <div className="right-icons">
          <button
            className="icon-button"
            title="Toggle theme"
            onClick={() => setIsDarkMode((prev) => !prev)}
          >
            {isDarkMode ? <FaSun className="nav-icon" /> : <FaMoon className="nav-icon" />}
          </button>

          <button className="icon-button notification" title="Notifications" onClick={handleNotifications}>
            <FaBell className="nav-icon" />
            <span className="badge">3</span>
          </button>

          <FaUserCircle
            className="profile-icon"
            onClick={() => navigate("/profile")}
          />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;