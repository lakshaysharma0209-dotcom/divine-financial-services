export function formatINR(num) {
  return '₹' + Math.round(num).toLocaleString('en-IN');
}

export function calculateEmiSchedule(amountInput, rateInput, tenureYearsInput) {
  const principal = Math.max(50000, Math.min(50000000, Number(amountInput) || 50000));
  const annualRate = Math.max(1, Math.min(36, Number(rateInput) || 8.5));
  const years = Math.max(1, Math.min(30, Math.round(Number(tenureYearsInput) || 1)));

  const monthlyRate = annualRate / 12 / 100;
  const totalMonths = years * 12;
  const compoundFactor = Math.pow(1 + monthlyRate, totalMonths);
  const emi = (principal * monthlyRate * compoundFactor) / (compoundFactor - 1);
  const totalPayable = emi * totalMonths;
  const totalInterest = totalPayable - principal;

  const principalPct = Math.round((principal / totalPayable) * 100);
  const interestPct = 100 - principalPct;

  let balance = principal;
  const schedule = [];

  for (let y = 1; y <= years; y += 1) {
    let yearPrincipal = 0;
    let yearInterest = 0;
    for (let m = 1; m <= 12; m += 1) {
      const interestForMonth = balance * monthlyRate;
      const principalForMonth = emi - interestForMonth;
      balance = Math.max(0, balance - principalForMonth);
      yearPrincipal += principalForMonth;
      yearInterest += interestForMonth;
    }
    schedule.push({
      year: y,
      principalPaid: yearPrincipal,
      interestPaid: yearInterest,
      totalPayment: yearPrincipal + yearInterest,
      closingBalance: balance,
    });
  }

  return {
    principal,
    annualRate,
    years,
    emi,
    totalPayable,
    totalInterest,
    principalPct,
    interestPct,
    schedule,
  };
}
