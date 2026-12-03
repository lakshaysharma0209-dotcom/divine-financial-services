import { Link, useLocation, useNavigate } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';

const QUICK_LINKS = [
  { label: 'Home', hash: '#home' },
  { label: 'About Us', hash: '#about' },
  { label: 'Why Choose Us', hash: '#why-choose-us' },
  { label: 'How It Works', hash: '#how-it-works' },
  { label: 'EMI Calculator', to: '/loan-calculator' },
  { label: 'FAQ', hash: '#faq' },
  { label: 'Contact Us', hash: '#contact' },
];

const FOOTER_LOAN_LINKS = [
  'Personal Loan',
  'Business Loan',
  'Home Loan',
  'Mortgage Loan',
  'Education Loan',
  'MSME Loan',
  'Working Capital',
  'Debt Consolidation',
];

const FOOTER_RECOVERY_LINKS = [
  'Loan Recovery Management',
  'EMI Collection Support',
  'Debt Resolution Assistance',
];

export default function Footer({ onOpenLegal }) {
  const location = useLocation();
  const navigate = useNavigate();

  const handleHashNavigation = (e, hash) => {
    e.preventDefault();
    if (location.pathname === '/') {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
      window.history.replaceState(null, '', `/${hash}`);
    } else {
      navigate(`/${hash}`);
    }
  };

  return (
    <footer className="bg-navy text-light-on-primary border-t border-gold/30">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl py-section-sm lg:py-section-md">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-light-on-primary-container/20">
          <div className="lg:col-span-4 flex flex-col gap-gutter-md">
            <BrandLogo variant="footer" />
            <p className="font-body text-body-sm text-light-on-primary-container max-w-sm">
              Reliable, transparent, and customer-oriented financial consultancy for individuals,
              businesses, and lending institutions.
            </p>
            <div className="flex items-center gap-gutter-sm pt-gutter-xs">
              <a
                href="/#contact"
                onClick={(e) => handleHashNavigation(e, '#contact')}
                aria-label="LinkedIn"
                className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container hover:text-gold flex items-center justify-center transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
                </svg>
              </a>
              <a
                href="/#contact"
                onClick={(e) => handleHashNavigation(e, '#contact')}
                aria-label="Facebook"
                className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container hover:text-gold flex items-center justify-center transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="/#contact"
                onClick={(e) => handleHashNavigation(e, '#contact')}
                aria-label="X"
                className="w-9 h-9 rounded bg-light-primary-container text-light-on-primary-container hover:text-gold flex items-center justify-center transition-colors duration-state-change"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-gold">Quick Links</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-primary-container">
              {QUICK_LINKS.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link to={item.to} className="hover:text-light-on-primary transition-colors">
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={`/${item.hash}`}
                      onClick={(e) => handleHashNavigation(e, item.hash)}
                      className="hover:text-light-on-primary transition-colors"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-gold">Loan Services</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-xs font-body text-body-sm text-light-on-primary-container">
              {FOOTER_LOAN_LINKS.map((label) => (
                <li key={label}>
                  <a
                    href="/#loan-solutions"
                    onClick={(e) => handleHashNavigation(e, '#loan-solutions')}
                    className="hover:text-light-on-primary transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-gold">Loan Recovery &amp; Contact</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-sm text-light-on-primary-container">
              {FOOTER_RECOVERY_LINKS.map((label) => (
                <li key={label}>
                  <a
                    href="/#loan-recovery"
                    onClick={(e) => handleHashNavigation(e, '#loan-recovery')}
                    className="hover:text-light-on-primary transition-colors"
                  >
                    {label}
                  </a>
                </li>
              ))}
              <li className="pt-gutter-xs font-mono text-mono-md text-light-on-primary tabular-nums">
                +91 98765 43210
              </li>
              <li>advisory@divinefinancialservices.in</li>
            </ul>
          </div>
        </div>

        <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md font-body text-body-sm text-light-on-primary-container">
          <p>© 2026 Divine Financial Services. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-gutter-lg">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="legal-modal-btn hover:text-gold transition-colors"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="legal-modal-btn hover:text-gold transition-colors"
            >
              Terms and Conditions
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('disclaimer')}
              className="legal-modal-btn hover:text-gold transition-colors"
            >
              Disclaimer
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
