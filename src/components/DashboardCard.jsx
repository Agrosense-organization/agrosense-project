import { FaTemperatureHigh } from "react-icons/fa";

function DashboardCard({ title, value, color }) {
  return (
    <div className="card shadow border-0 rounded-4 p-3 h-100">
      <FaTemperatureHigh size={30} color="#dc3545" />

      <h6 className="mt-3 text-muted">
        {title}
      </h6>

      <h3 className={color}>
        {value}
      </h3>
    </div>
  );
}

export default DashboardCard;