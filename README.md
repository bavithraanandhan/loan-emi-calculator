# Loan EMI Calculator

A responsive React + Vite web app that estimates monthly loan EMI, total interest and total repayment.

## Features
- Inputs for loan amount, annual interest rate and tenure in years
- Input validation with clear error messages
- Monthly EMI and total interest calculation
- Displays principal and total repayment breakdown
- Responsive layout for mobile and desktop
- Supports a 0% interest rate

## Run locally

1. Install [Node.js](https://nodejs.org/) (LTS version recommended).
2. Download and extract this project.
3. Open a terminal in the project folder and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## EMI formula

For a monthly interest rate greater than zero:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

Where:
- `P` = loan principal
- `r` = annual interest rate / 12 / 100
- `n` = tenure in months

At 0% interest, `EMI = P / n`.

## Notes
This calculator provides an estimate only. Actual EMI may differ based on lender fees, rate type, payment dates and repayment terms.
