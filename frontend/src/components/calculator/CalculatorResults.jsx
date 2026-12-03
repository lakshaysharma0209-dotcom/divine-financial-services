import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { domainApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';
import { formatINR } from '../../utils/emiCalculator';
import MaterialIcon from '../common/MaterialIcon';

export default function CalculatorResults({ loanType, result }) {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [saveError, setSaveError] = useState('');

  const handleSaveScenario = async () => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: '/loan-calculator' } });
      return;
    }

    setSaving(true);
    setSaveMessage('');
    setSaveError('');
    try {
      await domainApi.saveCalculation({
        loanType,
        amount: result.principal,
        interestRate: result.annualRate,
        tenureYears: result.years,
      });
      setSaveMessage('Scenario saved to your Client Portal.');
    } catch (err) {
      setSaveError(err.message || 'Unable to save calculation.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
      <div className="p-gutter-lg sm:p-gutter-xl rounded-lg bg-navy text-light-on-primary border border-gold/40 shadow-lg flex flex-col gap-gutter-lg">
        <div className="flex items-start justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-gold uppercase tracking-wider">
              Estimated Monthly EMI
            </span>
            <div
              id="res-emi"
              className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary tabular-nums"
            >
              {formatINR(result.emi)}
            </div>
          </div>
          <div className="w-12 h-12 rounded bg-light-primary-container border border-gold/40 flex items-center justify-center shrink-0">
            <MaterialIcon name="payments" className="text-gold text-[24px]" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-md border-t border-light-on-primary-container/20">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-primary-container">
              Principal
            </span>
            <span id="res-principal" className="font-mono text-mono-md text-light-on-primary tabular-nums">
              {formatINR(result.principal)}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-primary-container">
              Total Interest
            </span>
            <span id="res-interest" className="font-mono text-mono-md text-gold tabular-nums">
              {formatINR(result.totalInterest)}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-light-on-primary-container">
              Total Payable
            </span>
            <span id="res-total" className="font-mono text-mono-md text-light-on-primary tabular-nums">
              {formatINR(result.totalPayable)}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-sm pt-gutter-sm">
          <div className="flex items-center justify-between font-label text-label-sm">
            <span className="flex items-center gap-1.5 text-light-on-primary-container">
              <span className="w-2.5 h-2.5 rounded-full bg-royal-blue inline-block" />
              Principal (<span id="pct-principal" className="tabular-nums">{result.principalPct}%</span>)
            </span>
            <span className="flex items-center gap-1.5 text-gold-soft">
              <span className="w-2.5 h-2.5 rounded-full bg-gold inline-block" />
              Interest (<span id="pct-interest" className="tabular-nums">{result.interestPct}%</span>)
            </span>
          </div>
          <div className="w-full h-3 rounded-full bg-light-primary-container overflow-hidden flex">
            <div
              id="bar-principal"
              className="h-full bg-royal-blue transition-all duration-150"
              style={{ width: `${result.principalPct}%` }}
            />
            <div
              id="bar-interest"
              className="h-full bg-gold transition-all duration-150"
              style={{ width: `${result.interestPct}%` }}
            />
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
          <Link
            to="/#loan-inquiry"
            state={{ loanType, amount: result.principal }}
            className="flex-1 inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-gold text-on-gold-soft font-headline text-label-lg shadow-sm hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change"
          >
            <span>Apply for This Loan</span>
            <MaterialIcon name="arrow_forward" className="text-[18px]" />
          </Link>
          <button
            type="button"
            onClick={handleSaveScenario}
            disabled={saving}
            className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-3 rounded border border-light-on-primary-container/40 text-light-on-primary font-headline text-label-lg hover:bg-light-primary-container disabled:opacity-60 transition-colors duration-state-change"
          >
            <MaterialIcon name="bookmark_add" className="text-[18px]" />
            <span>{saving ? 'Saving...' : isAuthenticated ? 'Save' : 'Save Scenario'}</span>
          </button>
        </div>

        {saveMessage && (
          <p className="font-body text-body-sm text-gold-soft flex items-center gap-1.5">
            <MaterialIcon name="check_circle" filled className="text-gold text-[18px]" />
            <span>{saveMessage}</span>
          </p>
        )}
        {saveError && (
          <p role="alert" className="font-body text-body-sm text-dark-error">
            {saveError}
          </p>
        )}
      </div>

      <div className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-sm">
        <MaterialIcon name="info" className="text-royal-blue text-[20px] shrink-0 mt-0.5" />
        <p className="font-body text-body-sm text-light-on-surface-variant">
          Figures shown are indicative estimates. Final interest rates and tenure depend on credit
          assessment and partner lender policies.
        </p>
      </div>
    </div>
  );
}
