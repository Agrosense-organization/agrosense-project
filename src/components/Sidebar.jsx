import { Link } from "react-router-dom";
import {
  FaCloudSun,
  FaSeedling,
  FaRobot,
  FaBell,
  FaFileAlt,
  FaUser,
  FaTools,
} from "react-icons/fa";

function Sidebar() {
  return (
    <div
      className="bg-dark text-white p-3"
      style={{ width: "250px", minHeight: "100vh" }}
    >
      <h4 className="mb-4">Menu</h4>

      <Link className="btn btn-success w-100 mb-3" to="/weather">
        <FaCloudSun className="me-2" />
        Weather
      </Link>

      <Link className="btn btn-success w-100 mb-3" to="/sensor-data">
        <FaSeedling className="me-2" />
        Sensor Data
      </Link>

      <Link className="btn btn-success w-100 mb-3" to="/recommendations">
        <FaRobot className="me-2" />
        Recommendation
      </Link>

      <Link className="btn btn-success w-100 mb-3" to="/alerts">
        <FaBell className="me-2" />
        Alerts
      </Link>

      <Link className="btn btn-success w-100 mb-3" to="/dashboard">
        <FaFileAlt className="me-2" />
        Reports
      </Link>

      <Link className="btn btn-outline-light w-100 mb-3" to="/admin">
        <FaTools className="me-2" />
        Admin Panel
      </Link>
    </div>
  );
}

export default Sidebar;