
import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("1");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [result, setResult] = useState(null);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");

  const currencies = [
    { code: "USD", name: "US Dollar", symbol: "$" },
    { code: "EUR", name: "Euro", symbol: "€" },
    { code: "GBP", name: "British Pound", symbol: "£" },
    { code: "JPY", name: "Japanese Yen", symbol: "¥" },
    { code: "CAD", name: "Canadian Dollar", symbol: "C$" },
  ];

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult(null);
    setError("");
  };

  const handleConvert = async () => {
    if (!amount || Number(amount) <= 0 || !Number.isFinite(Number(amount))) {
      setError("Please enter a valid amount.");
      setResult(null);
      return;
    }

    setError("");

    if (fromCurrency === toCurrency) {
      setResult(Number(amount).toFixed(2));
      return;
    }

    setReloading(true);
    setResult(null);

    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch exchange rate.");
      }

      const data = await response.json();
      const rate = data.rates?.[toCurrency];

      if (typeof rate !== "number") {
        throw new Error("Exchange rate is not available for these currencies.");
      }

      setResult((Number(amount) * rate).toFixed(2));

    } catch (err) {
      setError(
        err.message || "Error fetching conversion rate. Please try again."
      );
    } finally {
      setReloading(false);
    }
  };

  const fromName = currencies.find(
    (currency) => currency.code === fromCurrency
  );

  const toName = currencies.find(
    (currency) => currency.code === toCurrency
  );

  return (
    <div className="app">

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <span>💱</span> Convertly
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#converter">Converter</a>
          <a href="#about">About</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">

          <span className="hero-tag">
            SIMPLE • FAST • RELIABLE
          </span>

          <h1>
            Convert money.
            <span>Explore the world.</span>
          </h1>

          <p>
            Convert currencies with the latest available exchange rates.
            Quick, simple and easy to use.
          </p>

          <a href="#converter" className="hero-btn">
            Start Converting →
          </a>

        </div>
      </section>

      {/* CONVERTER SECTION */}
      <main className="main-content" id="converter">

        <div className="section-heading">
          <span className="section-label">CURRENCY EXCHANGE</span>
          <h2>Currency Converter</h2>
          <p>Choose your currencies and enter the amount you want to convert.</p>
        </div>

        <section className="converter-card">

          <div className="converter-top">
            <div>
              <span className="card-label">CONVERT CURRENCY</span>
              <h2>Exchange Calculator</h2>
            </div>

            <span className="exchange-icon">💱</span>
          </div>

          {/* AMOUNT */}
          <div className="amount-group">
            <label htmlFor="amount">Enter Amount</label>

            <input
              id="amount"
              type="number"
              min="0"
              step="any"
              placeholder="Enter amount"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setResult(null);
                setError("");
              }}
            />
          </div>

          {/* CURRENCY SELECTION */}
          <div className="currency-selection">

            <div className="currency-group">
              <label htmlFor="fromCurrency">From</label>

              <select
                id="fromCurrency"
                value={fromCurrency}
                onChange={(e) => {
                  setFromCurrency(e.target.value);
                  setResult(null);
                  setError("");
                }}
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              className="swap-btn"
              onClick={handleSwap}
              type="button"
              aria-label="Swap currencies"
            >
              ⇄
            </button>

            <div className="currency-group">
              <label htmlFor="toCurrency">To</label>

              <select
                id="toCurrency"
                value={toCurrency}
                onChange={(e) => {
                  setToCurrency(e.target.value);
                  setResult(null);
                  setError("");
                }}
              >
                {currencies.map((currency) => (
                  <option key={currency.code} value={currency.code}>
                    {currency.code} - {currency.name}
                  </option>
                ))}
              </select>
            </div>

          </div>

          {/* CONVERT BUTTON */}
          <button
            className="convert-btn"
            onClick={handleConvert}
            disabled={reloading}
          >
            {reloading ? "Converting..." : "Convert Currency →"}
          </button>

          {/* ERROR */}
          {error && (
            <div className="error-message">
              <span>⚠️</span>
              <p>{error}</p>
            </div>
          )}

          {/* RESULT */}
          {result !== null && !error && (
            <div className="result">

              <span className="result-label">CONVERSION RESULT</span>

              <h2>
                {toName?.symbol}{Number(result).toLocaleString("en-US", {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                })}
              </h2>

              <p>
                {Number(amount).toLocaleString("en-US")} {fromCurrency}
                {" = "}
                {result} {toCurrency}
              </p>

              <div className="result-divider"></div>

              <p className="result-description">
                {fromName?.name} to {toName?.name}
              </p>

            </div>
          )}

          <p className="rate-note">
            Exchange rates provided by Frankfurter API.
          </p>

        </section>

        {/* FEATURES */}
        <section className="features" id="about">

          <div className="feature-card">
            <span>⚡</span>
            <h3>Fast Conversion</h3>
            <p>Convert currencies with just a few clicks.</p>
          </div>

          <div className="feature-card">
            <span>🌍</span>
            <h3>Global Currencies</h3>
            <p>Choose from the currencies available in the converter.</p>
          </div>

          <div className="feature-card">
            <span>🔄</span>
            <h3>Easy Exchange</h3>
            <p>Switch between your selected currencies instantly.</p>
          </div>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="footer-logo">
          💱 Convertly
        </a>

        <p>
          Making currency conversion simple and accessible.
        </p>

        <p className="footer-credit">
          Exchange rate data provided by Frankfurter.
        </p>

        <p className="copyright">
          © {new Date().getFullYear()} Convertly. All rights reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
