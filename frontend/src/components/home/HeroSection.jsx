import MaterialIcon from '../common/MaterialIcon';

const QUICK_PRESETS = [
  { label: 'Personal & Home Loans', preset: 'Personal Loan' },
  { label: 'Business & MSME Capital', preset: 'Business Loan' },
  { label: 'Mortgage & Property Loans', preset: 'Loan Against Property' },
];

const TRUST_INDICATORS = [
  { icon: 'groups', label: 'Customer-Focused Solutions' },
  { icon: 'bolt', label: 'Quick Assistance' },
  { icon: 'workspace_premium', label: 'Professional Financial Guidance' },
];

export default function HeroSection({ onSelectLoanPreset }) {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-light-on-primary">
      <div className="absolute inset-0">
        <img
          src="https://lh3.googleusercontent.com/aida/ALJJyrBF_wBBjEsKo-u2A__FFxviF1oI8qybhQWpMd83m-BZjB81PAG-tPLNgthDbXZBoYhGNrxw4qliehlpUeh6DTmD_jF3E-j6uMb6L9vJs9BcKTQ4qy3ONPLybvqH1CzSsrq4hqeMBQP37sXezaJnpMsB04YbZEYoNn99LzkOIByi__VK47gFlCpX1Zav48f4ZhBQfnjlL4cymgSIwQtdr2qpQQT0Tza0zDmOWDYQSbEafKE-uSDpq8Jmhay1rg"
          alt="Modern corporate financial headquarters atrium"
          className="w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-royal-blue/65" />
      </div>

      <div className="relative max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-md lg:py-section-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3.5 py-1.5 rounded-full bg-light-primary-container border border-gold/40">
              <MaterialIcon name="verified" filled className="text-gold text-[18px]" />
              <span className="font-label text-label-sm text-gold-soft uppercase tracking-wider">
                Trusted Financial &amp; Loan Consultancy
              </span>
            </div>

            <div className="flex flex-col gap-gutter-md">
              <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-primary text-balance">
                Your Financial Growth, Our Responsibility
              </h1>
              <p className="font-headline text-title-lg lg:text-headline-md text-gold-soft text-balance">
                Smart Financial Solutions. Easy Loan Assistance. Reliable Recovery Services.
              </p>
              <p className="font-body text-body-lg text-light-on-primary-container max-w-prose text-pretty">
                At Divine Financial Services, we help individuals and businesses achieve their
                financial goals with customized loan solutions and professional financial recovery
                services.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-xs">
              <a
                href="#loan-inquiry"
                data-component-id="button-with-icon"
                data-component-type="button"
                data-component-variant="with-icon"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded bg-gold text-on-gold-soft font-headline text-label-lg shadow-md hover:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-on-primary transition-colors duration-state-change ease-state-change"
              >
                <MaterialIcon name="edit_document" className="text-[20px]" />
                <span>Apply for a Loan</span>
              </a>

              <a
                href="#loan-solutions"
                data-component-id="button-secondary"
                data-component-type="button"
                data-component-variant="secondary"
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3.5 rounded border border-light-on-primary-container/50 bg-light-primary-container/70 text-light-on-primary font-headline text-label-lg hover:bg-royal-blue hover:border-light-on-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold transition-colors duration-state-change ease-state-change"
              >
                <span>Explore Our Services</span>
                <MaterialIcon name="arrow_downward" className="text-[20px]" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md pt-gutter-lg border-t border-light-on-primary-container/20">
              {TRUST_INDICATORS.map((item) => (
                <div key={item.label} className="flex items-center gap-gutter-sm">
                  <div className="w-10 h-10 rounded bg-light-primary-container flex items-center justify-center shrink-0 border border-gold/30">
                    <MaterialIcon name={item.icon} className="text-gold text-[20px]" />
                  </div>
                  <span className="font-headline text-label-md text-light-on-primary">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 hidden lg:block">
            <div className="p-gutter-lg rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant shadow-xl flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm pb-gutter-sm border-b border-light-surface-variant">
                <div>
                  <span className="font-label text-label-sm text-royal-blue uppercase tracking-wider">
                    Advisory Desk
                  </span>
                  <h2 className="font-headline text-title-lg text-navy">Quick Eligibility Check</h2>
                </div>
                <div className="w-10 h-10 rounded bg-gold-soft text-on-gold-soft flex items-center justify-center">
                  <MaterialIcon name="account_balance" className="text-[22px]" />
                </div>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Not sure which loan product fits your profile? Choose a category below to start your
                personalized inquiry.
              </p>
              <div className="flex flex-col gap-gutter-sm">
                {QUICK_PRESETS.map((item) => (
                  <button
                    key={item.preset}
                    type="button"
                    onClick={() => onSelectLoanPreset(item.preset)}
                    className="quick-preset-btn flex items-center justify-between px-3.5 py-2.5 rounded border border-light-outline-variant hover:border-royal-blue hover:bg-light-surface-container-low text-left transition-colors duration-state-change"
                  >
                    <span className="font-headline text-label-md text-navy">{item.label}</span>
                    <MaterialIcon name="arrow_forward" className="text-royal-blue text-[18px]" />
                  </button>
                ))}
              </div>
              <a
                href="#contact"
                className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm w-full py-2.5 rounded bg-light-secondary-container text-light-on-secondary-container font-headline text-label-md hover:bg-royal-blue hover:text-light-on-secondary transition-colors duration-state-change"
              >
                <MaterialIcon name="support_agent" className="text-[18px]" />
                <span>Speak With an Advisor</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
