import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">

            <h2 className="text-center mb-4">AgroSense Sign Up</h2>

            <input className="form-control mb-3" placeholder="Full Name" />
            <input className="form-control mb-3" type="email" placeholder="Email" />
            <input className="form-control mb-3" type="password" placeholder="Password" />

            <button
              className="btn btn-success w-100"
              onClick={() => navigate("/")}
            >
              Create Account
            </button>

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