import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  signInWithEmail,
  signInWithSocial,
  googleProvider,
  microsoftProvider,
} from "../firebase";
import farmBg from "../assets/farm-bg.png";
import sensorImg from "../assets/sensor.png";
import logo from "../assets/logo.png";
import {
  FaLeaf,
  FaUser,
  FaLock,
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaMicrosoft,
  FaRobot,
  FaChartBar,
  FaCloudSun,
  FaSeedling,
  FaSignInAlt,
  FaMoon,
  FaSun,
} from "react-icons/fa";

import "./Login.css";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [loadingProvider, setLoadingProvider] = useState("");

  useEffect(() => {
    if (location.state?.successMessage) {
      setSuccessMessage(location.state.successMessage);
      // Clear location state so refresh doesn't show it again
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location, navigate]);

  useEffect(() => {
    if (!error && !successMessage) return;

    const timer = window.setTimeout(() => {
      setError("");
      setSuccessMessage("");
    }, 3200);

    return () => window.clearTimeout(timer);
  }, [error, successMessage]);

  const handleSignin = async (event) => {
    event.preventDefault();
    setError("");
    setSuccessMessage("");

    if (!email || !password) {
      setError("Email and password are required.");
      return;
    }

    setLoading(true);
    setLoadingProvider("email");
    try {
      const result = await signInWithEmail(email, password);
      if (result.success) {
        setSuccessMessage("Signed in successfully. Redirecting...");
        window.setTimeout(() => navigate("/dashboard", { replace: true }), 400);
        return;
      }

      setError(result.error || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
      setLoadingProvider("");
    }
  };

  const handleSocialLogin = async (provider) => {
    setError("");
    setSuccessMessage("");

    const providerId = provider?.id || provider?.providerId || "social";
    const options =
      providerId === "google"
        ? ["farmer@gmail.com", "agronomist@gmail.com", "admin@gmail.com"]
        : ["farmer@outlook.com", "agronomist@outlook.com", "admin@live.com"];

    let selectedEmail = null;
    if (typeof window !== "undefined") {
      const promptText = `Select a ${providerId === "google" ? "Google" : "Microsoft"} account to continue:\n1. ${options[0]}\n2. ${options[1]}\n3. ${options[2]}`;
      const answer = window.prompt(promptText, options[0]);

      if (!answer) {
        setError("Please choose an account to continue.");
        return;
      }

      const normalized = answer.trim().toLowerCase();
      if (/^\d$/.test(normalized)) {
        const optionIndex = Number(normalized) - 1;
        selectedEmail = options[optionIndex] || null;
      } else {
        selectedEmail =
          options.find((option) => option.toLowerCase() === normalized) || null;
      }

      if (!selectedEmail) {
        setError("Please choose one of the available account options.");
        return;
      }
    }

    setLoading(true);
    setLoadingProvider(provider?.id || provider?.providerId || "social");

    try {
      const result = await signInWithSocial(provider, selectedEmail);
      if (result.success) {
        setSuccessMessage(`Signed in with ${provider?.displayName || provider?.name || "social provider"}. Redirecting...`);
        window.setTimeout(() => navigate("/dashboard", { replace: true }), 400);
        return;
      }

      setError(result.error || "Social sign-in failed.");
    } finally {
      setLoading(false);
      setLoadingProvider("");
    }
  };

  return (
    <div className={`login-page ${darkMode ? "dark" : ""}`}>
      <div className="theme-toggle">
        <FaSun />
        <label className="switch">
          <input
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
          />
          <span className="slider"></span>
        </label>
        <FaMoon />
      </div>

      <div className="login-container">
        <div
          className="left-panel"
          style={{
            backgroundImage: `url(${farmBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
          }}
        >
          <div className="overlay"></div>

          <div className="left-content">
            <div className="logo">
              <img src={logo} alt="AgroSense Logo" className="logo-image" />
              <div>
                <h2>AgroSense</h2>
                <p>Telemetry Driven Crop Prescription System</p>
              </div>
            </div>

            <h1>
              Smart Farming
              <br />
              <span>Better Future</span>
            </h1>

            <p className="description">
              Real-time monitoring, AI-powered insights,
              <br />
              and data-driven recommendations for healthier crops and higher yield.
            </p>

            <div className="feature-card">
              <div className="feature">
                <FaSeedling />
                <span>Real-time Monitoring</span>
              </div>
              <div className="feature">
                <FaCloudSun />
                <span>Weather Updates</span>
              </div>
              <div className="feature">
                <FaRobot />
                <span>AI Recommendation</span>
              </div>
              <div className="feature">
                <FaChartBar />
                <span>Data Analytics</span>
              </div>
            </div>

            <img src={sensorImg} alt="IoT Sensor" className="sensor-image" />

            <div className="quote">
              <p>
                "Empowering farmers with technology for a sustainable tomorrow."
              </p>
            </div>
          </div>
        </div>

        <div className="right-panel">
          <div className="login-box">
            <h1>
              Welcome Back!
              <FaLeaf className="leaf-small" />
            </h1>

            <p className="subtitle">Sign in to continue to AgroSense</p>

            {error && <div className="toast error">{error}</div>}
            {successMessage && <div className="toast success">{successMessage}</div>}

            <form onSubmit={handleSignin}>
              <label>Email Address</label>
              <div className="input-box">
                <FaUser />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                />
              </div>

              <div className="password-head">
                <label>Password</label>
                <button
                  type="button"
                  className="text-link"
                  onClick={() => navigate("/forgot-password")}
                >
                  Forgot Password?
                </button>
              </div>

              <div className="input-box">
                <FaLock />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
                <span
                  className="eye"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </span>
              </div>

              <div className="remember">
                <label>
                  <input type="checkbox" />
                  Remember Me
                </label>
              </div>

              <button className="login-btn" type="submit" disabled={loading}>
                {loading && loadingProvider === "email" ? (
                  <span className="spinner" aria-hidden="true" />
                ) : (
                  <FaSignInAlt />
                )}
                {loading && loadingProvider === "email" ? "Signing In..." : "Sign In"}
              </button>
            </form>

            <div className="divider">
              <span>or continue with</span>
            </div>

            <div className="social-buttons">
              <button
                type="button"
                onClick={() => handleSocialLogin(googleProvider)}
                disabled={loading}
              >
                {loading && loadingProvider === "google" ? (
                  <span className="spinner" aria-hidden="true" />
                ) : (
                  <FaGoogle />
                )}
                Google
              </button>
              <button
                type="button"
                onClick={() => handleSocialLogin(microsoftProvider)}
                disabled={loading}
              >
                {loading && loadingProvider === "microsoft" ? (
                  <span className="spinner" aria-hidden="true" />
                ) : (
                  <FaMicrosoft />
                )}
                Microsoft
              </button>
            </div>

            <p className="signup">
              Don't have an account?
              <span onClick={() => navigate("/signup")}> Sign Up</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
