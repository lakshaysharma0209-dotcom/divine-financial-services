import { formatINR } from '../../utils/emiCalculator';

export default function AmortizationTable({ schedule, years, showAllYears, onToggleShowAll }) {
  const visibleRows = showAllYears ? schedule : schedule.slice(0, 5);

  return (
    <div className="mt-gutter-xl rounded-lg bg-light-surface-container-lowest border border-light-outline-variant shadow-sm overflow-hidden">
      <div className="p-gutter-lg border-b border-light-surface-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div>
          <h2 className="font-headline text-title-lg text-navy">Yearly Amortization Schedule</h2>
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Annual breakdown of principal repayment, interest cost, and closing balance.
          </p>
        </div>
        {years > 5 && (
          <button
            id="toggle-schedule-btn"
            type="button"
            onClick={onToggleShowAll}
            className="self-start sm:self-auto px-gutter-md py-2 rounded border border-light-outline-variant bg-light-surface-container-low font-headline text-label-md text-navy hover:border-royal-blue transition-colors"
          >
            {showAllYears ? 'Show First 5 Years' : `Show All ${years} Years`}
          </button>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-light-surface-container-low border-b border-light-outline-variant font-headline text-label-md text-navy">
              <th className="px-gutter-lg py-3">Year</th>
              <th className="px-gutter-lg py-3 text-right">Principal Paid</th>
              <th className="px-gutter-lg py-3 text-right">Interest Paid</th>
              <th className="px-gutter-lg py-3 text-right">Total Payment</th>
              <th className="px-gutter-lg py-3 text-right">Closing Balance</th>
            </tr>
          </thead>
          <tbody
            id="amortization-body"
            className="divide-y divide-light-surface-variant font-mono text-mono-md text-light-on-surface tabular-nums"
          >
            {visibleRows.map((row) => (
              <tr key={row.year} className="hover:bg-light-surface-container-low">
                <td className="px-gutter-lg py-3 font-headline text-navy">Year {row.year}</td>
                <td className="px-gutter-lg py-3 text-right">{formatINR(row.principalPaid)}</td>
                <td className="px-gutter-lg py-3 text-right">{formatINR(row.interestPaid)}</td>
                <td className="px-gutter-lg py-3 text-right">{formatINR(row.totalPayment)}</td>
                <td className="px-gutter-lg py-3 text-right font-semibold text-navy">
                  {formatINR(row.closingBalance)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
