
const Main = () => {
  return (
    <>
      <div className="container text-center" style={{ marginTop: "5rem" }}>
        <h1 className="fw-bold" style={{ fontSize: "clamp(24px, 4vw, 52px)" }}>
          Make Smarter Investment Decisions
        </h1>

        <p
          className="text-secondary mt-4 fw-bold"
          style={{ fontSize: "clamp(14px, 1.5vw, 20px)" }}
        >
          Welcome to Stock Prediction Portal, your platform for exploring stock
          market trends and analyzing market movements. Discover historical
          stock performance, visualize price trends, and explore AI-powered
          predictive insights to better understand potential market
          opportunities. Our platform combines historical market data, technical
          indicators, and predictive analysis to provide meaningful insights
          into stock price movements. Whether you are exploring market trends or
          analyzing individual stocks, Stock Prediction Portal aims to make
          complex market information easier to understand and accessible to
          everyone.
        </p>

        <p
          className="text-secondary mt-4 small fw-bold"
          style={{ fontSize: "clamp(14px, 1.5vw, 20px)" }}
        >
          <strong className="text-warning">Financial Risk Disclaimer:</strong>{" "}
          Stock market investments are subject to market risks. Stock
          predictions and analytical insights provided by this platform are for
          educational and informational purposes only and should not be
          considered financial advice or investment recommendations. Past
          performance does not guarantee future results. Always conduct your own
          research before making investment decisions.
        </p>
      </div>
    </>
  );
};

export default Main;
