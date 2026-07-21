import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import { getCurrentUser } from "../firebase";
import { getNotificationSettings } from "../services/alerts";
import { FaEdit, FaSave, FaTimes } from "react-icons/fa";

function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({});
  const [saveMessage, setSaveMessage] = useState("");
  const [notifications, setNotifications] = useState({
    emailAlerts: true,
    smsAlerts: true,
    criticalOnly: false,
  });

  useEffect(() => {
    const current = getCurrentUser();
    if (!current) {
      navigate("/");
      return;
    }
    setProfile(current);
    setNotifications(getNotificationSettings(current));
  }, [navigate]);

  const handleToggle = (setting) => {
    setNotifications((prev) => {
      const updated = { ...prev, [setting]: !prev[setting] };
      if (profile) {
        const updatedProfile = {
          ...profile,
          notificationSettings: updated,
        };
        setProfile(updatedProfile);
        try {
          window.localStorage.setItem("agrosense_current_user", JSON.stringify(updatedProfile));
        } catch (e) {
          console.warn("Unable to persist notification settings", e);
        }
      }
      return updated;
    });
  };

  const handleEditClick = () => {
    setEditData({
      name: profile.name,
      phone: profile.phone,
      location: profile.location,
      farmSize: profile.farmSize,
    });
    setIsEditing(true);
    setSaveMessage("");
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditData({});
    setSaveMessage("");
  };

  const handleSaveEdit = () => {
    const updatedProfile = {
      ...profile,
      name: editData.name,
      phone: editData.phone,
      location: editData.location,
      farmSize: editData.farmSize,
      notificationSettings: notifications,
    };
    setProfile(updatedProfile);
    // Persist to localStorage
    try {
      window.localStorage.setItem("agrosense_current_user", JSON.stringify(updatedProfile));
    } catch (e) {
      console.warn("Unable to persist profile update", e);
    }
    setIsEditing(false);
    setSaveMessage("Profile updated successfully!");
    setTimeout(() => setSaveMessage(""), 3000);
  };

  const handleEditChange = (field, value) => {
    setEditData((prev) => ({ ...prev, [field]: value }));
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

        {/* Save Success Toast */}
        {saveMessage && (
          <div className="alert alert-success py-2 px-3 d-inline-block ms-3" role="alert">
            {saveMessage}
          </div>
        )}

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

                {isEditing ? (
                  <>
                    <input
                      type="text"
                      className="form-control form-control-sm mb-2 text-center fw-bold"
                      value={editData.name}
                      onChange={(e) => handleEditChange("name", e.target.value)}
                      placeholder="Full Name"
                    />
                    <p className="text-success small mb-3">{profile.role}</p>
                  </>
                ) : (
                  <>
                    <h4 className="fw-bold text-dark mb-1">{profile.name}</h4>
                    <p className="text-success small mb-3">{profile.role}</p>
                  </>
                )}

                <hr />
                <div className="text-start">
                  <div className="mb-2">
                    <label className="text-muted small">Location</label>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={editData.location}
                        onChange={(e) => handleEditChange("location", e.target.value)}
                      />
                    ) : (
                      <div className="fw-semibold small text-dark">{profile.location}</div>
                    )}
                  </div>
                  <div className="mb-2">
                    <label className="text-muted small">Email Address</label>
                    <div className="fw-semibold small text-dark">{profile.email}</div>
                  </div>
                  <div className="mb-2">
                    <label className="text-muted small">Phone Number</label>
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={editData.phone}
                        onChange={(e) => handleEditChange("phone", e.target.value)}
                      />
                    ) : (
                      <div className="fw-semibold small text-dark">{profile.phone}</div>
                    )}
                  </div>
                  <div>
                    <label className="text-muted small">Member Since</label>
                    <div className="fw-semibold small text-dark">{profile.joinedDate}</div>
                  </div>
                </div>

                {/* Edit / Save / Cancel Buttons */}
                <div className="mt-3">
                  {isEditing ? (
                    <div className="d-flex gap-2 justify-content-center">
                      <button className="btn btn-success btn-sm d-inline-flex align-items-center gap-1" onClick={handleSaveEdit}>
                        <FaSave /> Save
                      </button>
                      <button className="btn btn-outline-secondary btn-sm d-inline-flex align-items-center gap-1" onClick={handleCancelEdit}>
                        <FaTimes /> Cancel
                      </button>
                    </div>
                  ) : (
                    <button className="btn btn-outline-success btn-sm d-inline-flex align-items-center gap-1" onClick={handleEditClick}>
                      <FaEdit /> Edit Profile
                    </button>
                  )}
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
                    {isEditing ? (
                      <input
                        type="text"
                        className="form-control form-control-sm mt-1"
                        value={editData.farmSize}
                        onChange={(e) => handleEditChange("farmSize", e.target.value)}
                      />
                    ) : (
                      <div className="fs-5 fw-bold text-dark mt-1">{profile.farmSize}</div>
                    )}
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
              <p className="text-muted small mb-3">
                Alerts will be sent to <strong>{profile.name}</strong> at <strong>{profile.phone}</strong>
              </p>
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

              <button
                className="btn btn-success mt-2 align-self-start"
                onClick={() => {
                  const updatedProfile = { ...profile, notificationSettings: notifications };
                  setProfile(updatedProfile);
                  try {
                    window.localStorage.setItem("agrosense_current_user", JSON.stringify(updatedProfile));
                  } catch (e) {
                    console.warn("Unable to persist notification settings", e);
                  }
                  setSaveMessage("Notification settings saved!");
                  setTimeout(() => setSaveMessage(""), 3000);
                }}
              >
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
