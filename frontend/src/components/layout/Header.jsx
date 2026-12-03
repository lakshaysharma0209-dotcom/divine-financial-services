import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import BrandLogo from '../common/BrandLogo';
import MaterialIcon from '../common/MaterialIcon';

const NAV_LINKS = [
  { label: 'Home', hash: '#home' },
  { label: 'About Us', hash: '#about' },
  { label: 'Our Services', hash: '#our-services' },
  { label: 'Loan Solutions', hash: '#loan-solutions' },
  { label: 'Loan Recovery', hash: '#loan-recovery' },
  { label: 'EMI Calculator', to: '/loan-calculator' },
  { label: 'Contact Us', hash: '#contact' },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isCalculatorPage = location.pathname === '/loan-calculator';
  const isDashboardPage = location.pathname === '/dashboard';
  const isAuthPage = location.pathname === '/login' || location.pathname === '/register';

  const handleHashNavigation = (e, hash) => {
    e.preventDefault();
    setMobileMenuOpen(false);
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
    <header className="sticky top-0 z-50 bg-light-surface-container-lowest border-b border-light-outline-variant shadow-sm">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex items-center justify-between gap-gutter-md min-h-[76px]">
          <Link
            to="/#home"
            onClick={(e) => handleHashNavigation(e, '#home')}
            className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue rounded-sm"
          >
            <BrandLogo variant="header" />
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-gutter-md xl:gap-gutter-lg"
          >
            {NAV_LINKS.map((item) => {
              if (item.to) {
                const active = isCalculatorPage;
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    aria-current={active ? 'page' : undefined}
                    className={`whitespace-nowrap font-headline text-label-md transition-colors duration-state-change ${
                      active
                        ? 'text-navy font-semibold'
                        : 'text-light-on-surface-variant hover:text-royal-blue'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              const isHomeActive =
                !isCalculatorPage &&
                !isDashboardPage &&
                !isAuthPage &&
                ((item.hash === '#home' && (!location.hash || location.hash === '#home')) ||
                  location.hash === item.hash);

              return (
                <a
                  key={item.label}
                  href={`/${item.hash}`}
                  onClick={(e) => handleHashNavigation(e, item.hash)}
                  className={`whitespace-nowrap font-headline text-label-md transition-colors duration-state-change ${
                    isHomeActive
                      ? 'text-navy'
                      : 'text-light-on-surface-variant hover:text-royal-blue'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-gutter-sm shrink-0">
            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded border border-light-outline-variant bg-light-surface-container-low text-navy font-headline text-label-md hover:border-royal-blue transition-colors"
                >
                  <MaterialIcon name="dashboard" className="text-[18px] text-royal-blue" />
                  <span>{user?.name?.split(' ')[0] || 'Portal'}</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="hidden sm:inline-flex items-center justify-center px-3.5 py-2.5 rounded bg-light-primary text-light-on-primary font-headline text-label-md hover:bg-royal-blue transition-colors"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="hidden sm:inline-flex items-center justify-center px-3.5 py-2.5 rounded border border-light-outline-variant text-navy font-headline text-label-md hover:border-royal-blue hover:bg-light-surface-container-low transition-colors"
                >
                  Sign In
                </Link>
                <a
                  href="/#loan-inquiry"
                  onClick={(e) => handleHashNavigation(e, '#loan-inquiry')}
                  data-component-id="button-primary"
                  data-component-type="button"
                  data-component-variant="primary"
                  className="hidden sm:inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-headline text-label-lg shadow-sm hover:bg-royal-blue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
                >
                  <span>Get a Loan</span>
                </a>
              </>
            )}

            <button
              id="mobile-menu-btn"
              data-component-id="button-icon"
              data-component-type="button"
              data-component-variant="icon"
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary transition-colors duration-state-change ease-state-change"
            >
              <MaterialIcon name={mobileMenuOpen ? 'close' : 'menu'} className="text-[22px]" />
            </button>
          </div>
        </div>

        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile Navigation"
          className={`${mobileMenuOpen ? 'block' : 'hidden'} lg:hidden pb-gutter-lg pt-gutter-sm border-t border-light-surface-variant`}
        >
          <div className="flex flex-col gap-gutter-sm">
            {NAV_LINKS.map((item) => {
              if (item.to) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`mobile-nav-link px-3 py-2 rounded font-headline text-label-lg hover:bg-light-surface-container-low ${
                      isCalculatorPage ? 'text-navy' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <a
                  key={item.label}
                  href={`/${item.hash}`}
                  onClick={(e) => handleHashNavigation(e, item.hash)}
                  className={`mobile-nav-link px-3 py-2 rounded font-headline text-label-lg hover:bg-light-surface-container-low ${
                    !isCalculatorPage && item.hash === '#home'
                      ? 'text-navy'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}

            {isAuthenticated ? (
              <>
                <Link
                  to="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link px-3 py-2 rounded font-headline text-label-lg text-navy hover:bg-light-surface-container-low"
                >
                  Client Portal ({user?.name})
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    logout();
                    navigate('/');
                  }}
                  className="mobile-nav-link mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-headline text-label-lg"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mobile-nav-link px-3 py-2 rounded font-headline text-label-lg text-royal-blue hover:bg-light-surface-container-low"
                >
                  Client Portal Sign In
                </Link>
                <a
                  href="/#loan-inquiry"
                  onClick={(e) => handleHashNavigation(e, '#loan-inquiry')}
                  className="mobile-nav-link mt-gutter-xs inline-flex items-center justify-center px-gutter-lg py-3 rounded bg-light-primary text-light-on-primary font-headline text-label-lg"
                >
                  <span>Get a Loan</span>
                </a>
              </>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
