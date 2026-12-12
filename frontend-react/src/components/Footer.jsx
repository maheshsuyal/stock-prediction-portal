

const Footer = () => {
  return (
    <footer className="py-3 mt-auto" style={{ backgroundColor: "#0F172A" }}>
      <div className="container">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
          <p className="text-secondary mb-0 text-center">
            © 2026 Stock Prediction Portal. All Rights Reserved.
          </p>

          <p className="text-secondary mb-0 text-center">
            Made with <span style={{ color: "#10B981" }}>♥</span> for Smarter
            Insights
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer