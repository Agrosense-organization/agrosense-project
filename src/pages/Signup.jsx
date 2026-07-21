import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signUpWithEmail } from "../firebase";

function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignup = async (event) => {
    event.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("Please enter your name, email, and password.");
      return;
    }

    setLoading(true);
    const result = await signUpWithEmail(name, email, password);
    setLoading(false);

    if (result.success) {
      navigate("/", { replace: true, state: { successMessage: "Sign up successful! Please sign in to continue." } });
      return;
    }

    setError(result.error || "Sign up failed. Please try again.");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">
            <h2 className="text-center mb-4">AgroSense Sign Up</h2>

            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSignup}>
              <input
                className="form-control mb-3"
                name="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
              />
              <input
                className="form-control mb-3"
                type="email"
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
              />
              <input
                className="form-control mb-3"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
              />

              <button className="btn btn-success w-100" type="submit" disabled={loading}>
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p className="text-center mt-3">
              Already have an account?
              <span
                style={{ color: "green", cursor: "pointer" }}
                onClick={() => navigate("/")}
              >
                {" "}Login
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Signup;
