import { CALCULATOR_LOAN_TYPES, CALCULATOR_PRESETS } from '../../data/siteContent';

export default function CalculatorControls({
  loanType,
  amount,
  rate,
  tenure,
  onLoanTypeChange,
  onAmountChange,
  onRateChange,
  onTenureChange,
  onApplyPreset,
}) {
  return (
    <div className="lg:col-span-7 p-gutter-lg sm:p-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-gutter-xl">
      <div className="flex flex-col gap-gutter-sm">
        <span className="font-label text-label-md text-navy">Quick Category Presets</span>
        <div className="flex flex-wrap gap-gutter-sm">
          {CALCULATOR_PRESETS.map((preset) => {
            const isSelected =
              loanType === preset.type &&
              Number(amount) === preset.amount &&
              Number(rate) === preset.rate &&
              Number(tenure) === preset.tenure;

            return (
              <button
                key={preset.label}
                type="button"
                onClick={() => onApplyPreset(preset)}
                className={`calc-preset-btn px-3.5 py-2 rounded-full border font-headline text-label-md text-navy transition-colors ${
                  isSelected
                    ? 'border-royal-blue bg-light-secondary-container'
                    : 'border-light-outline-variant bg-light-surface-container-low hover:border-royal-blue hover:bg-light-secondary-container'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      <label className="flex flex-col gap-gutter-xs w-full">
        <span className="font-label text-label-md text-navy">Loan Category</span>
        <select
          id="calc-loan-type"
          value={loanType}
          onChange={(e) => onLoanTypeChange(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-body text-body-md focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
        >
          {CALCULATOR_LOAN_TYPES.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-md">
          <label htmlFor="calc-amount-input" className="font-label text-label-md text-navy">
            Loan Amount (INR)
          </label>
          <div className="relative flex items-center w-44">
            <span className="absolute left-3 font-mono text-mono-md text-light-on-surface-variant pointer-events-none">
              ₹
            </span>
            <input
              id="calc-amount-input"
              type="number"
              min="50000"
              max="50000000"
              step="25000"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              onBlur={() =>
                onAmountChange(Math.max(50000, Math.min(50000000, Number(amount) || 50000)))
              }
              className="w-full pl-7 pr-3 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-md text-navy text-right tabular-nums focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
            />
          </div>
        </div>
        <input
          id="calc-amount-range"
          type="range"
          min="50000"
          max="50000000"
          step="25000"
          value={Math.max(50000, Math.min(50000000, Number(amount) || 50000))}
          onChange={(e) => onAmountChange(e.target.value)}
          aria-label="Loan amount slider"
          className="w-full accent-royal-blue cursor-pointer"
        />
        <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
          <span>₹50,000</span>
          <span>₹2.5 Cr</span>
          <span>₹5 Cr</span>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-md">
          <label htmlFor="calc-rate-input" className="font-label text-label-md text-navy">
            Interest Rate (% p.a.)
          </label>
          <div className="relative flex items-center w-32">
            <input
              id="calc-rate-input"
              type="number"
              min="6"
              max="24"
              step="0.1"
              value={rate}
              onChange={(e) => onRateChange(e.target.value)}
              onBlur={() =>
                onRateChange(Number(Math.max(6, Math.min(24, Number(rate) || 8.5)).toFixed(1)))
              }
              className="w-full pl-3 pr-7 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-md text-navy text-right tabular-nums focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
            />
            <span className="absolute right-3 font-mono text-mono-md text-light-on-surface-variant pointer-events-none">
              %
            </span>
          </div>
        </div>
        <input
          id="calc-rate-range"
          type="range"
          min="6"
          max="24"
          step="0.1"
          value={Math.max(6, Math.min(24, Number(rate) || 8.5))}
          onChange={(e) => onRateChange(e.target.value)}
          aria-label="Interest rate slider"
          className="w-full accent-royal-blue cursor-pointer"
        />
        <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
          <span>6.0%</span>
          <span>15.0%</span>
          <span>24.0%</span>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between gap-gutter-md">
          <label htmlFor="calc-tenure-input" className="font-label text-label-md text-navy">
            Loan Tenure (Years)
          </label>
          <div className="relative flex items-center w-32">
            <input
              id="calc-tenure-input"
              type="number"
              min="1"
              max="30"
              step="1"
              value={tenure}
              onChange={(e) => onTenureChange(e.target.value)}
              onBlur={() =>
                onTenureChange(Math.max(1, Math.min(30, Math.round(Number(tenure) || 1))))
              }
              className="w-full pl-3 pr-10 py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-mono text-mono-md text-navy text-right tabular-nums focus:border-royal-blue focus:ring-2 focus:ring-light-secondary-container focus:outline-none"
            />
            <span className="absolute right-3 font-label text-label-sm text-light-on-surface-variant pointer-events-none">
              Yrs
            </span>
          </div>
        </div>
        <input
          id="calc-tenure-range"
          type="range"
          min="1"
          max="30"
          step="1"
          value={Math.max(1, Math.min(30, Math.round(Number(tenure) || 1)))}
          onChange={(e) => onTenureChange(e.target.value)}
          aria-label="Loan tenure slider"
          className="w-full accent-royal-blue cursor-pointer"
        />
        <div className="flex justify-between font-mono text-label-sm text-light-on-surface-variant tabular-nums">
          <span>1 Yr</span>
          <span>15 Yrs</span>
          <span>30 Yrs</span>
        </div>
      </div>
    </div>
  );
}
