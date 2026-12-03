import { RECOVERY_SERVICES } from '../../data/siteContent';
import MaterialIcon from '../common/MaterialIcon';

export default function LoanRecoverySection({ onSelectLoanPreset }) {
  return (
    <section id="loan-recovery" className="py-section-md lg:py-section-lg bg-navy text-light-on-primary">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-gold uppercase tracking-wider">
                Ethical &amp; Compliant Receivables Support
              </span>
              <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-light-on-primary text-balance">
                Professional Loan Recovery Solutions
              </h2>
              <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
                We help financial institutions, lenders, and businesses manage overdue accounts
                through professional, transparent, and legally compliant recovery support.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              {RECOVERY_SERVICES.map((item) => (
                <div
                  key={item.title}
                  className="p-gutter-md rounded-md bg-light-primary-container border border-light-on-primary-container/15 flex items-start gap-gutter-sm"
                >
                  <MaterialIcon name={item.icon} className="text-gold text-[22px] shrink-0 mt-0.5" />
                  <div>
                    <h3 className={`font-headline ${item.titleClass} text-light-on-primary`}>
                      {item.title}
                    </h3>
                    <p className="font-body text-body-sm text-light-on-primary-container text-balance">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-gutter-xs">
              <button
                type="button"
                onClick={() => onSelectLoanPreset('Loan Recovery Consultancy')}
                className="loan-learn-more inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-gold text-on-gold-soft font-headline text-label-lg shadow-md hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change"
              >
                <MaterialIcon name="gavel" className="text-[20px]" />
                <span>Get Recovery Assistance</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-lg overflow-hidden border border-gold/30 shadow-xl bg-light-primary-container">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrA3fVQbz2eGfsZiqT91QBZT3ddBvz-L0mk4IO8d6wGo7Q-RHgtu6JkMZzsGf6CkE8Yb7s6rcO-HWzoIIr0YiNuTkIhJYi15LUuTr2bSG_A81AwEX-RjTzQB3xQbhLQQ1Y9b_gDt9Snpb7-hUOBwwPs3JnVMTfmF1mld7Gz4yJZT6JKz7VZvVS9QCjeQRxq6zq_DrshINTKzhWvDJisbwsUfqcoCFdMCjc0UN_y90kFV4wjM7yI0NIlVU7x9IUg"
                alt="Respectful corporate financial mediation meeting"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-gutter-lg flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm text-gold uppercase tracking-wider">
                  Dignity &amp; Compliance First
                </span>
                <p className="font-body text-body-sm text-light-on-primary-container">
                  Every recovery engagement adheres strictly to fair practice codes, respectful
                  borrower dialogue, and documented legal compliance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
