import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getCurrentUser } from "../firebase";

function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const current = getCurrentUser();
    if (!current) {
      navigate("/");
      return;
    }
    setProfile(current);
  }, [navigate]);

  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: true,
    criticalOnly: false,
  });

  const handleToggle = (setting) => {
    setNotifications((prev) => ({
      ...prev,
      [setting]: !prev[setting],
    }));
  };

  if (!profile) {
    return (
      <div className="container mt-4 text-center">
        <div className="spinner-border text-success" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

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
          {/* Left Column: Profile Card */}
          <div className="col-lg-4 mb-4">
            <div className="card shadow border-0 text-center p-4 h-100">
              <div className="card-body">
                <div 
                  className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center mx-auto mb-3" 
                  style={{ width: "90px", height: "90px", fontSize: "40px" }}
                >
                  👤
                </div>
                <h4 className="fw-bold text-dark mb-1">{profile.name}</h4>
                <p className="text-success small mb-3">{profile.role}</p>
                <hr />
                <div className="text-start">
                  <div className="mb-2">
                    <label className="text-muted small">Location</label>
                    <div className="fw-semibold small text-dark">{profile.location}</div>
                  </div>
                  <div className="mb-2">
                    <label className="text-muted small">Email Address</label>
                    <div className="fw-semibold small text-dark">{profile.email}</div>
                  </div>
                  <div className="mb-2">
                    <label className="text-muted small">Phone Number</label>
                    <div className="fw-semibold small text-dark">{profile.phone}</div>
                  </div>
                  <div>
                    <label className="text-muted small">Member Since</label>
                    <div className="fw-semibold small text-dark">{profile.joinedDate}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Farm Details and Settings */}
          <div className="col-lg-8 mb-4">
            <div className="card shadow border-0 p-4 h-100">
              <h4 className="card-title text-success mb-4 fw-bold">🌾 Farm Details & Settings</h4>
              
              <div className="row g-3 mb-4">
                <div className="col-md-6">
                  <div className="p-3 border rounded bg-light">
                    <div className="text-muted small">Farm Size</div>
                    <div className="fs-5 fw-bold text-dark mt-1">{profile.farmSize}</div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="p-3 border rounded bg-light">
                    <div className="text-muted small">Cultivated Crops</div>
                    <div className="mt-1">
                      {profile.primaryCrops.map((crop, index) => (
                        <span key={index} className="badge bg-success-subtle text-success me-1">
                          {crop}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <hr />

              <h5 className="fw-bold text-dark mb-3">🔔 Notification Alerts Settings</h5>
              
              <div className="list-group list-group-flush mb-3">
                <div className="list-group-item px-0 d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="fw-semibold mb-0">Email Notifications</h6>
                    <small className="text-muted">Receive daily summary reports and soil quality telemetry digests.</small>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      role="switch"
                      checked={notifications.emailAlerts}
                      onChange={() => handleToggle("emailAlerts")}
                    />
                  </div>
                </div>

                <div className="list-group-item px-0 d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="fw-semibold mb-0">SMS Critical Alerts</h6>
                    <small className="text-muted">Receive instant text alerts for severe water depletion and frost conditions.</small>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      role="switch"
                      checked={notifications.smsAlerts}
                      onChange={() => handleToggle("smsAlerts")}
                    />
                  </div>
                </div>

                <div className="list-group-item px-0 d-flex justify-content-between align-items-center">
                  <div>
                    <h6 className="fw-semibold mb-0">High-Priority Alerts Only</h6>
                    <small className="text-muted">Suppress low battery and non-critical warnings from telemetry feed.</small>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      role="switch"
                      checked={notifications.criticalOnly}
                      onChange={() => handleToggle("criticalOnly")}
                    />
                  </div>
                </div>
              </div>

              <button className="btn btn-success mt-2 align-self-start">
                Save Configurations
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Profile;
