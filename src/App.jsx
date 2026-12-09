import React, { useState } from "react";

const App = () => {
  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("EUR");
  const [result, setResult] = useState(null);
  const [reloading, setReloading] = useState(false);
  const [error, setError] = useState("");

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult(null);
  };

  const handleConvert = async () => {
    if (!amount || amount <= 0) {
      setError("Enter a valid amount.");
      return;
    }
    if (fromCurrency === toCurrency) {
      setResult(Number(amount).toFixed(2));
      setError("the currencies are the same");
      return;
    }
    setReloading(true);
    setError("");

    try {
      const response = await fetch(
        `https://api.frankfurter.dev/v1/latest?base=${fromCurrency}&symbols=${toCurrency}`,
      );

      if (!response.ok) {
        throw new Error("Failed To Fetch Exchange Rate");
      }

      const data = await response.json();
      setResult((Number(amount) * data.rates[toCurrency]).toFixed(2));
    } catch (err) {
      setError("Error Fetching Conversion Rate. Please Try Again");
    } finally {
      setReloading(false);
    }
  };

  return (
    <div className="container">
      <section className="card">
        <h1>Currency Converter</h1>

        <p>Convert your Currency in real time</p>

        <label>Enter Amount</label>
        <input
          type="number"
          placeholder="Enter Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        <section className="overall">
          <div>
            <label>From </label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="CAD">CAD - Canadian Dollar</option>
            </select>
          </div>

          <button className="swap" onClick={handleSwap}>
            ⇄
          </button>

          <div>
            <label>To </label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="CAD">CAD - Canadian Dollar</option>
            </select>
          </div>
        </section>
         
        <button
          className="convert-btn"
          onClick={handleConvert}
          disabled={reloading}
        >
          {reloading ? "Converting..." : "Convert Currency"}
        </button>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

        {result !== null && !error && (
          <div className="result">
            <h2>Conversion Result</h2>
            <p>
              <strong>
                {amount} {fromCurrency} = {result} {toCurrency}
              </strong>
            </p>
          </div>
        )}
      </section>
    </div>
  );
};

export default App;