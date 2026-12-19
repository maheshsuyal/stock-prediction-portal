import { Link } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const handelRegistration = async (e) => {
    e.preventDefault();
    setLoading(true);
    const userData = {
      username,
      email,
      password,
    };

    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/api/v1/register/",
        userData,
      );
      console.log("response.data=> ", response.data)
      console.log("Registration Successful")
      setErrors({})
      setSuccess(true)
    } catch (error) {
      setErrors(error.response.data);
      console.log(error.response.data);
      setSuccess(false)
    } finally {
      setLoading(false)
    }
  };
  return (
    <div
      className="container d-flex justify-content-center align-items-center py-5"
      style={{ minHeight: "75vh" }}
    >
      <div
        className="card border-0 shadow-lg p-4"
        style={{
          backgroundColor: "#1E293B",
          width: "100%",
          maxWidth: "430px",
          borderRadius: "15px",
        }}
      >
        <h2 className="text-white text-center fw-bold mb-2">Create Account</h2>
        {success && (
          <div
            className="alert alert-success d-flex align-items-center justify-content-center gap-2 text-center py-3 px-2 mb-4"
            role="alert"
            style={{
              fontSize: "16px",
              fontWeight: "600",
              borderRadius: "10px",
              overflowWrap: "anywhere",
            }}
          >
            <i className="bi bi-check-circle-fill fs-5"></i>
            <span>Registration Successful! Your account has been created.</span>
          </div>
        )}

        <p className="text-secondary text-center mb-4">
          Join Stock Prediction Portal
        </p>

        <form onSubmit={handelRegistration}>
          <div className="mb-3">
            <label className="form-label text-white">Username</label>
            <input
              type="text"
              className="form-control"
              placeholder="Enter username"
              value={username}
              onChange={(e) => {
                setUsername(e.target.value);
              }}
            />
            <div className="w-100 overflow-hidden">
              <small
                className="text-danger d-block text-wrap"
                style={{ overflowWrap: "anywhere" }}
              >
                {errors.username}
              </small>
            </div>
          </div>

          <div className="mb-3">
            <label className="form-label text-white">Email</label>
            <input
              type="email"
              className="form-control"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
              }}
            />
            <div className="w-100 overflow-hidden">
              <small
                className="text-danger d-block text-wrap"
                style={{ overflowWrap: "anywhere" }}
              >
                {errors.email}
              </small>
            </div>
          </div>

          <div className="mb-4">
            <label className="form-label text-white">Password</label>
            <input
              type="password"
              className="form-control"
              placeholder="Enter password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
              }}
            />
            <div className="w-100 overflow-hidden">
              <small
                className="text-danger d-block text-wrap"
                style={{ overflowWrap: "anywhere" }}
              >
                {errors.password}
              </small>
            </div>
          </div>

          <button
            type="submit"
            className="btn w-100 text-white fw-bold py-2"
            style={{ backgroundColor: "#10B981" }}
            disabled={loading}
          >
            {loading ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  role="status"
                  aria-hidden="true"
                ></span>
                Creating Account...
              </>
            ) : (
              "Create Account"
            )}
          </button>
        </form>

        <p className="text-secondary text-center mt-4 mb-0">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-decoration-none fw-bold"
            style={{ color: "#10B981" }}
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
