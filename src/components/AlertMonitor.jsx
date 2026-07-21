import { useEffect } from "react";
import { getSensors, sendAlertNotification } from "../services/api";
import { getAlertRecipient } from "../services/alerts";

export default function AlertMonitor() {
  useEffect(() => {
    // Request permission for OS-level notifications
    if (Notification.permission !== "granted" && Notification.permission !== "denied") {
      Notification.requestPermission();
    }

    const checkMoistureLevels = async () => {
      try {
        const sensors = await getSensors();
        
        sensors.forEach(async (sensor) => {
          // If moisture drops below 35%, it's a critical alert
          if (sensor.soilMoisture < 35) {
            const notifiedKey = `agrosense_alerted_${sensor.id}`;
            const alreadyNotified = localStorage.getItem(notifiedKey);

            if (!alreadyNotified) {
              const alertMessage = `Moisture level dropped to ${sensor.soilMoisture}% in ${sensor.name}. Immediate irrigation required!`;
              
              // 1. Show OS-level Desktop Notification (Simulating SMS/Message)
              if (Notification.permission === "granted") {
                new Notification("🚨 AgroSense Critical Alert", {
                  body: alertMessage,
                  icon: "/favicon.ico", // Or any suitable icon
                });
              } else {
                // Fallback to native browser alert if permission not granted
                alert(`🚨 AgroSense Critical Alert: ${alertMessage}`);
              }

              // 2. Dispatch to Backend to simulate Email & SMS routing
              const recipient = getAlertRecipient();
              if (recipient) {
                await sendAlertNotification({
                  name: recipient.name,
                  phone: recipient.phone,
                  email: recipient.email,
                  alertType: "critical",
                  message: alertMessage,
                });
              }

              // 3. Prevent duplicate spamming by recording in localStorage
              localStorage.setItem(notifiedKey, "true");
              
              // (Optional) Automatically clear the flag after 1 hour so they can be notified again later if it drops again
              setTimeout(() => {
                localStorage.removeItem(notifiedKey);
              }, 60 * 60 * 1000);
            }
          } else {
            // If moisture goes back to normal (>= 35), reset the alert flag
            localStorage.removeItem(`agrosense_alerted_${sensor.id}`);
          }
        });
      } catch (err) {
        console.error("AlertMonitor failed to fetch sensors:", err);
      }
    };

    // Check immediately, then poll every 10 seconds
    checkMoistureLevels();
    const intervalId = setInterval(checkMoistureLevels, 10000);

    return () => clearInterval(intervalId);
  }, []);

  // This is a headless component, it renders nothing
  return null;
}
