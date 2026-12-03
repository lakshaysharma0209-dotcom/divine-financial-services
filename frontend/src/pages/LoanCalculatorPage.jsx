import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import AmortizationTable from '../components/calculator/AmortizationTable';
import CalculatorControls from '../components/calculator/CalculatorControls';
import CalculatorResults from '../components/calculator/CalculatorResults';
import MaterialIcon from '../components/common/MaterialIcon';
import { calculateEmiSchedule } from '../utils/emiCalculator';

export default function LoanCalculatorPage() {
  const [loanType, setLoanType] = useState('Home Loan');
  const [amount, setAmount] = useState(2500000);
  const [rate, setRate] = useState(8.5);
  const [tenure, setTenure] = useState(15);
  const [showAllYears, setShowAllYears] = useState(false);

  useEffect(() => {
    document.title = 'Loan Calculator — Divine Financial Services';
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const result = useMemo(
    () => calculateEmiSchedule(amount, rate, tenure),
    [amount, rate, tenure]
  );

  const handleApplyPreset = (preset) => {
    setLoanType(preset.type);
    setAmount(preset.amount);
    setRate(preset.rate);
    setTenure(preset.tenure);
  };

  return (
    <>
      <section className="bg-gradient-to-r from-navy to-royal-blue text-light-on-primary py-section-sm lg:py-section-md border-b border-gold/30">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm max-w-2xl">
              <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1 rounded-full bg-light-primary-container border border-gold/40">
                <MaterialIcon name="calculate" className="text-gold text-[16px]" />
                <span className="font-label text-label-sm text-gold-soft uppercase tracking-wider">
                  Financial Planning Tool
                </span>
              </div>
              <h1 className="font-display text-display-lg-mobile lg:text-headline-xl text-light-on-primary text-balance">
                Loan &amp; EMI Calculator
              </h1>
              <p className="font-body text-body-lg text-light-on-primary-container text-pretty">
                Estimate your monthly installment, total interest payable, and repayment schedule
                before submitting your loan inquiry.
              </p>
            </div>
            <Link
              to="/#loan-solutions"
              className="self-start md:self-auto inline-flex items-center gap-gutter-xs font-headline text-label-lg text-gold-soft hover:text-light-on-primary transition-colors"
            >
              <MaterialIcon name="arrow_back" className="text-[18px]" />
              <span>All Loan Solutions</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-section-sm lg:py-section-md bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <CalculatorControls
              loanType={loanType}
              amount={amount}
              rate={rate}
              tenure={tenure}
              onLoanTypeChange={setLoanType}
              onAmountChange={setAmount}
              onRateChange={setRate}
              onTenureChange={setTenure}
              onApplyPreset={handleApplyPreset}
            />
            <CalculatorResults loanType={loanType} result={result} />
          </div>

          <AmortizationTable
            schedule={result.schedule}
            years={result.years}
            showAllYears={showAllYears}
            onToggleShowAll={() => setShowAllYears((prev) => !prev)}
          />
        </div>
      </section>
    </>
  );
}
