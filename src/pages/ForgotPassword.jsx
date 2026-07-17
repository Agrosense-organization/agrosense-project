import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card shadow p-4">

            <h2 className="text-center mb-4">
              Forgot Password
            </h2>

            <input
              type="email"
              className="form-control mb-3"
              placeholder="Enter your email"
            />

        <button
            className="btn btn-success w-100"
            onClick={() => {
            alert("Password reset link sent successfully!");navigate("/");
       }}
     >
           Send Reset Link
            </button>

            <p className="text-center mt-3">
              <span
                style={{ color: "green", cursor: "pointer" }}
                onClick={() => navigate("/")}
              >
                Back to Login
              </span>
            </p>

          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;