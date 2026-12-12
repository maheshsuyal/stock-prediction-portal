

const Header = () => {
  return (
    <>
      <nav
        className="navbar navbar-dark py-2"
        style={{ backgroundColor: "#0F172A" }}
      >
        <div className="container d-flex justify-content-between align-items-center">
          <a href="/" className="navbar-brand d-flex align-items-center gap-2">
            <img src="/logo.png" alt="Logo" width="70" height="70" />

            <span className="fw-bold fs-4">
              Stock <span style={{ color: "#10B981" }}>Prediction</span> Portal
            </span>
          </a>

          <div className="d-flex align-items-center gap-2">
            <a href="/login" className="btn btn-outline-light">
              Login
            </a>

            <a
              href="/register"
              className="btn text-white btn-register "
              style={{ backgroundColor: "#10B981" }}
            >
              Register
            </a>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Header;
