
import React, { useState } from "react";

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState("500000");
  const [interestRate, setInterestRate] = useState("10");
  const [tenure, setTenure] = useState("5");

  const [results, setResults] = useState(null);
  const [error, setError] = useState("");

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const calculateEMI = () => {
    const principal = Number(loanAmount);
    const annualRate = Number(interestRate);
    const years = Number(tenure);

    if (
      loanAmount.trim() === "" ||
      interestRate.trim() === "" ||
      tenure.trim() === ""
    ) {
      setError("Please fill in all fields.");
      setResults(null);
      return;
    }

    if (
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years)
    ) {
      setError("Please enter valid numbers.");
      setResults(null);
      return;
    }

    if (principal <= 0 || principal > 100000000) {
      setError("Loan amount must be between ₹1 and ₹10 crore.");
      setResults(null);
      return;
    }

    if (annualRate < 0 || annualRate > 100) {
      setError("Interest rate must be between 0% and 100%.");
      setResults(null);
      return;
    }

    if (years < 1 / 12 || years > 30) {
      setError("Tenure must be between 1 month and 30 years.");
      setResults(null);
      return;
    }

    const monthlyRate = annualRate / 12 / 100;
    const numberOfMonths = Math.round(years * 12);

    let emi;

    if (monthlyRate === 0) {
      emi = principal / numberOfMonths;
    } else {
      const power = Math.pow(1 + monthlyRate, numberOfMonths);

      emi =
        (principal * monthlyRate * power) /
        (power - 1);
    }

    const totalPayment = emi * numberOfMonths;
    const totalInterest = totalPayment - principal;

    setResults({
      emi,
      principal,
      totalInterest,
      totalPayment,
      numberOfMonths,
    });

    setError("");
  };

  const resetCalculator = () => {
    setLoanAmount("500000");
    setInterestRate("10");
    setTenure("5");
    setResults(null);
    setError("");
  };

  const principalPercentage = results
    ? (results.principal / results.totalPayment) * 100
    : 0;

  const interestPercentage = results
    ? (results.totalInterest / results.totalPayment) * 100
    : 0;

  return (
    <div className="calculator-container">

      <div className="calculator-header">
        <div>
          <span className="eyebrow">SMART FINANCIAL PLANNING</span>
          <h1>Loan EMI Calculator</h1>
          <p>
            Plan your loan repayments with confidence.
          </p>
        </div>

        <div className="header-icon">₹</div>
      </div>

      <div className="calculator-content">

        {/* Loan Input Section */}
        <div className="input-section">

          <h2>Loan Details</h2>

          <div className="form-group">
            <label htmlFor="loanAmount">
              Loan Amount (₹)
            </label>

            <input
              id="loanAmount"
              type="number"
              min="1"
              max="100000000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              placeholder="Enter loan amount"
            />
          </div>

          <div className="form-group">
            <label htmlFor="interestRate">
              Interest Rate (% per annum)
            </label>

            <input
              id="interestRate"
              type="number"
              min="0"
              max="100"
              step="0.01"
              value={interestRate}
              onChange={(e) => setInterestRate(e.target.value)}
              placeholder="Enter interest rate"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tenure">
              Loan Tenure (Years)
            </label>

            <input
              id="tenure"
              type="number"
              min="0.083333"
              max="30"
              step="any"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
              placeholder="Enter tenure"
            />
          </div>

          {error && (
            <p className="error-message" role="alert">
              {error}
            </p>
          )}

          <div className="button-group">
            <button
              className="calculate-btn"
              onClick={calculateEMI}
            >
              Calculate EMI
            </button>

            <button
              className="reset-btn"
              onClick={resetCalculator}
              type="button"
            >
              Reset
            </button>
          </div>

          <p className="input-note">
            Enter your loan details to calculate your monthly EMI.
          </p>

        </div>

        {/* Loan Results Section */}
        <div className="result-section">

          <h2>Loan Summary</h2>

          <div className="emi-card">
            <p>Monthly EMI</p>

            <h1>
              {results
                ? formatCurrency(results.emi)
                : "₹0.00"}
            </h1>

            <span>Estimated monthly repayment</span>
          </div>

          <div className="result-item">
            <span>Principal Amount</span>

            <strong>
              {results
                ? formatCurrency(results.principal)
                : "—"}
            </strong>
          </div>

          <div className="result-item">
            <span>Total Interest</span>

            <strong>
              {results
                ? formatCurrency(results.totalInterest)
                : "—"}
            </strong>
          </div>

          <div className="result-item">
            <span>Total Payment</span>

            <strong>
              {results
                ? formatCurrency(results.totalPayment)
                : "—"}
            </strong>
          </div>

          {results && (
            <div className="breakdown-section">

              <h3>Payment Breakdown</h3>

              <div className="chart-container">

                <div
                  className="donut-chart"
                  style={{
                    background: `conic-gradient(
                      #2563eb 0% ${principalPercentage}%,
                      #f59e0b ${principalPercentage}% 100%
                    )`,
                  }}
                >
                  <div className="chart-center">
                    <strong>100%</strong>
                    <span>Payment</span>
                  </div>
                </div>

              </div>

              <div className="legend-item">
                <span className="legend-color principal-color"></span>
                <span>Principal</span>
                <strong>{principalPercentage.toFixed(1)}%</strong>
              </div>

              <div className="legend-item">
                <span className="legend-color interest-color"></span>
                <span>Interest</span>
                <strong>{interestPercentage.toFixed(1)}%</strong>
              </div>

              <div className="tenure-info">
                Loan duration: <strong>{results.numberOfMonths} months</strong>
              </div>

            </div>
          )}

        </div>
      </div>

      <div className="calculator-footer">
        <span>Loan EMI Calculator</span>
        <span>For estimation purposes only</span>
      </div>

    </div>
  );
}

export default EMICalculator;
