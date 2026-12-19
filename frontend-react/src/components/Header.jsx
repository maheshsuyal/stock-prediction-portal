import { Link } from "react-router-dom";
const Header = () => {
  return (
    <nav
      className="navbar navbar-dark py-2"
      style={{ backgroundColor: "#0F172A" }}
    >
      <div className="container d-flex justify-content-between align-items-center flex-wrap gap-2">
        <Link
          to="/"
          className="navbar-brand d-flex align-items-center gap-2 mb-0"
          style={{ minWidth: 0, flex: "1 1 auto" }}
        >
          <img
            src="/logo.png"
            alt="Logo"
            width="70"
            height="70"
            style={{ objectFit: "contain", flexShrink: 0 }}
          />

          <span
            className="fw-bold"
            style={{
              fontSize: "clamp(14px, 2vw, 22px)",
              lineHeight: "1.2",
              overflowWrap: "break-word",
            }}
          >
            Stock <span style={{ color: "#10B981" }}>Prediction</span> Portal
          </span>
        </Link>

        <div className="d-flex align-items-center gap-2 flex-shrink-0">
          <Link to="/login" className="btn btn-outline-light">
            Login
          </Link>

          <Link
            to="/register"
            className="btn text-white btn-register"
            style={{ backgroundColor: "#10B981" }}
          >
            Register
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Header;
