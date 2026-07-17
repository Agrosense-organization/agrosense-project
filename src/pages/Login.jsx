import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { isFirebaseConfigured, auth, googleProvider, microsoftProvider, signInWithEmail, signInWithSocial } from "../firebase";
import "./Login.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailSignIn = async (e) => {
    e?.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Please enter email and password.");
      return;
    }

    setLoading(true);
    const result = await signInWithEmail(email, password);
    if (result.success) {
      navigate("/dashboard");
    } else {
      setError(result.error || "Failed to sign in");
    }
    setLoading(false);
  };

  const handleGoogleLogin = () => {
    // In development, simulate Google login
    // In production with Firebase, use signInWithPopup with googleProvider
    console.log("🔐 Redirecting to Google Login...");
    // Redirect to Google OAuth consent screen (when Firebase is configured)
    if (isFirebaseConfigured && googleProvider) {
      handleSocial(googleProvider);
    } else {
      // Development mode - redirect to Google sign-in page
      window.location.href = 'https://accounts.google.com/o/oauth2/v2/auth?client_id=YOUR_GOOGLE_CLIENT_ID&redirect_uri=http://localhost:5175&response_type=code&scope=openid%20profile%20email';
    }
  };

  const handleMicrosoftLogin = () => {
    // In development, simulate Microsoft login
    // In production with Firebase, use signInWithPopup with microsoftProvider
    console.log("🔐 Redirecting to Microsoft Login...");
    // Redirect to Microsoft OAuth consent screen (when Firebase is configured)
    if (isFirebaseConfigured && microsoftProvider) {
      handleSocial(microsoftProvider);
    } else {
      // Development mode - redirect to Microsoft sign-in page
      window.location.href = 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize?client_id=YOUR_MICROSOFT_CLIENT_ID&redirect_uri=http://localhost:5175&response_type=code&scope=openid%20profile%20email';
    }
  };

  return (
    <div className="login-page">
      <div className="login-card split">
        <div className="promo-side">
          <div className="promo-content">
            <div className="brand-row">
              <img src="/images/logo.png" alt="AgroSense" className="brand-logo" onError={(e)=>{e.target.style.display='none'}} />
              <h3 className="brand-name">AgroSense</h3>
            </div>

            <h1 className="promo-title">Smart Farming<br/><span>Better Future</span></h1>
            <p className="promo-desc">Real-time monitoring, AI-powered insights, and data-driven recommendations for healthier crops and higher yield.</p>

            <div className="promo-features">
              <div className="feature">Real-time<br/>Monitoring</div>
              <div className="feature">Weather<br/>Updates</div>
              <div className="feature">AI<br/>Recommendation</div>
              <div className="feature">Data<br/>Analytics</div>
            </div>

            <blockquote className="promo-quote">"Empowering farmers with technology for a sustainable tomorrow."</blockquote>
          </div>
        </div>

        <div className="form-side">
          <div className="form-inner">
            <h2 className="welcome-title">Welcome Back!</h2>
            <p className="welcome-sub">Sign in to continue to AgroSense</p>

            <form onSubmit={handleEmailSignIn}>
              <label className="field-label">Email Address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={loading}
              />

              <label className="field-label mt-3">Password <span className="forgot" onClick={() => navigate('/forgot-password')}>Forgot Password?</span></label>
              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  className="form-control"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={loading}
                />
                <button type="button" className="password-toggle" onClick={() => setShowPassword(p => !p)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              <div className="form-row">
                <label className="remember"><input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} /> Remember Me</label>
              </div>

              {error && <p className="login-error">{error}</p>}

              <button className="btn sign-btn" type="submit" disabled={loading}>
                <span className="sign-icon">→</span> {loading ? "Signing In..." : "Sign In"}
              </button>
            </form>

            <div className="divider">or continue with</div>

            <div className="socials">
              <button 
                className="social-btn google-btn" 
                onClick={handleGoogleLogin}
                disabled={loading}
                title="Sign in with Google"
              >
                <svg className="social-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                <span>Google</span>
              </button>
              <button 
                className="social-btn microsoft-btn" 
                onClick={handleMicrosoftLogin}
                disabled={loading}
                title="Sign in with Microsoft"
              >
                <svg className="social-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="1" width="9" height="9" fill="#F25022"/>
                  <rect x="14" y="1" width="9" height="9" fill="#7FBA00"/>
                  <rect x="1" y="14" width="9" height="9" fill="#00A4EF"/>
                  <rect x="14" y="14" width="9" height="9" fill="#FFB900"/>
                </svg>
                <span>Microsoft</span>
              </button>
            </div>

            <div className="signup-row">Don't have an account? <button className="link-btn" onClick={() => navigate('/signup')}>Sign Up</button></div>
          </div>
        </div>
      </div>
    </div>
  );
}