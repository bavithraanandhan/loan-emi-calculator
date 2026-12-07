
import { useState } from 'react';

function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [years, setYears] = useState('5');

  const principal = Number(amount);
  const interest = Number(rate);
  const tenure = Number(years);

  const months = Math.round(tenure * 12);

  // Input validation
  const valid =
    amount.trim() !== '' &&
    rate.trim() !== '' &&
    years.trim() !== '' &&
    Number.isFinite(principal) &&
    Number.isFinite(interest) &&
    Number.isFinite(tenure) &&
    principal > 0 &&
    principal <= 100000000 &&
    interest >= 0 &&
    interest <= 50 &&
    tenure > 0 &&
    tenure <= 30 &&
    months >= 1 &&
    months <= 360;

  let emi = 0;
  let totalInterest = 0;
  let totalPayment = 0;

  // EMI calculation
  if (valid) {
    const monthlyRate = interest / 12 / 100;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);

      emi =
        (principal * monthlyRate * factor) /
        (factor - 1);
    }

    totalPayment = emi * months;
    totalInterest = totalPayment - principal;
  }

  // Indian currency format
  const money = (value) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(value);

  return (
    <div className="page-shell">

      <div className="calculator-card">

        <div className="intro">
          <div className="eyebrow">
            <span className="eyebrow-dot"></span>
            SIMPLE FINANCE TOOL
          </div>

          <h1>Loan EMI Calculator</h1>

          <p className="subtitle">
            Plan your repayments before you borrow.
            Calculate your monthly EMI easily.
          </p>
        </div>

        <div className="content-grid">

          {/* Loan Input Section */}
          <div className="form-panel">

            <h2>Loan Details</h2>

            <div className="field">
              <label htmlFor="amount">Loan Amount (₹)</label>

              <div className="input-wrap">
                <span className="prefix">₹</span>

                <input
                  id="amount"
                  type="number"
                  min="1"
                  max="100000000"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="rate">
                Annual Interest Rate (%)
              </label>

              <div className="input-wrap">

                <input
                  id="rate"
                  type="number"
                  min="0"
                  max="50"
                  step="0.1"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                />

                <span className="suffix">%</span>
              </div>
            </div>

            <div className="field">
              <label htmlFor="years">Loan Tenure</label>

              <div className="input-wrap">

                <input
                  id="years"
                  type="number"
                  min="0.01"
                  max="30"
                  step="0.5"
                  value={years}
                  onChange={(e) => setYears(e.target.value)}
                />

                <span className="suffix">Years</span>
              </div>
            </div>

            {!valid && (
              <p className="error">
                Enter a valid loan amount, interest rate
                and tenure.
              </p>
            )}

            <div className="hint">
              <span className="hint-icon">i</span>
              Enter your loan details to calculate
              your monthly EMI.
            </div>

          </div>

          {/* EMI Result Section */}
          <div className="results-panel">

            <div className="results-top">

              <span className="result-label">
                YOUR ESTIMATED MONTHLY EMI
              </span>

              <div className="emi-value">
                {valid ? money(emi) : '—'}
              </div>

              <span className="result-caption">
                per month
              </span>

            </div>

            <div className="result-breakdown">

              <div className="breakdown-row">
                <span>Principal Amount</span>

                <strong>
                  {valid ? money(principal) : '—'}
                </strong>
              </div>

              <div className="breakdown-row">
                <span>Total Interest</span>

                <strong>
                  {valid ? money(totalInterest) : '—'}
                </strong>
              </div>

              <div className="breakdown-row total-row">
                <span>Total Payment</span>

                <strong>
                  {valid ? money(totalPayment) : '—'}
                </strong>
              </div>

            </div>

            {valid && (
              <div className="payment-bar">

                <div
                  className="principal-bar"
                  style={{
                    width: `${(principal / totalPayment) * 100}%`
                  }}
                ></div>

                <div className="interest-bar"></div>

              </div>
            )}

            <div className="legend">
              <span>
                <i className="legend-principal"></i>
                Principal
              </span>

              <span>
                <i className="legend-interest"></i>
                Interest
              </span>
            </div>

            {valid && (
              <p className="tenure-note">
                Repayment period: {months} monthly instalments
              </p>
            )}

          </div>

        </div>

        <footer>
          Estimate only. Actual EMI may vary based on
          lender terms, fees and repayment schedule.
        </footer>

      </div>

      <p className="bottom-note">
        A simple way to understand your loan repayment.
      </p>

    </div>
  );
}

export default App;
