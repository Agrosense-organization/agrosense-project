import { useState, useEffect } from "react";
import { getHealth } from "../services/api";

function BackendStatus() {
  const [status, setStatus] = useState("Checking...");
  const [online, setOnline] = useState(null);

  useEffect(() => {
    getHealth()
      .then((message) => {
        setStatus(message);
        setOnline(true);
      })
      .catch(() => {
        setStatus("Backend offline");
        setOnline(false);
      });
  }, []);

  return (
    <span
      className={`badge ${online === true ? "bg-success" : online === false ? "bg-danger" : "bg-secondary"} p-2`}
    >
      {online === true ? "● " : online === false ? "● " : ""}
      {status}
    </span>
  );
}

export default BackendStatus;
