import { Link } from 'react-router-dom';
import { FEATURED_CATEGORIES, LOAN_SERVICES } from '../../data/loanServices';
import MaterialIcon from '../common/MaterialIcon';

export default function LoanServicesSection({ onSelectLoanPreset }) {
  return (
    <section id="our-services" className="py-section-md lg:py-section-lg bg-light-surface">
      <div id="loan-solutions" className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg mb-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-label text-label-md text-royal-blue uppercase tracking-wider">
              Comprehensive Lending Portfolio
            </span>
            <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-navy text-balance">
              Our Loan Services
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Whether you are funding a home, expanding an enterprise, or consolidating existing
              obligations, we match your profile with structured loan options.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-gutter-sm self-start lg:self-auto">
            <Link
              to="/loan-calculator"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded border border-light-outline-variant bg-light-surface-container-lowest text-navy font-headline text-label-lg hover:border-royal-blue hover:bg-light-secondary-container transition-colors duration-state-change"
            >
              <MaterialIcon name="calculate" className="text-[18px]" />
              <span>EMI Calculator</span>
            </Link>
            <a
              href="#loan-inquiry"
              className="inline-flex items-center gap-gutter-sm px-gutter-lg py-3 rounded bg-navy text-light-on-primary font-headline text-label-lg hover:bg-royal-blue transition-colors duration-state-change"
            >
              <span>Request Custom Quote</span>
              <MaterialIcon name="arrow_forward" className="text-[18px]" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg mb-gutter-xl">
          {FEATURED_CATEGORIES.map((category) => (
            <div
              key={category.title}
              className="rounded-lg overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5">
                <img
                  src={category.image}
                  alt={category.imageAlt}
                  className="w-full h-48 sm:h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 p-gutter-lg flex flex-col justify-center gap-gutter-sm">
                <span
                  className={`px-2.5 py-1 self-start rounded-full font-label text-label-sm ${category.badgeClass}`}
                >
                  {category.badge}
                </span>
                <h3 className="font-headline text-title-md text-navy">{category.title}</h3>
                <p className="font-body text-body-sm text-light-on-surface-variant text-pretty">
                  {category.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {LOAN_SERVICES.map((service) => (
            <article
              key={service.id}
              data-component-id="card-action"
              data-component-type="card"
              data-component-variant="action"
              className="group h-full flex flex-col justify-between gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm hover:border-royal-blue hover:shadow-md transition-colors duration-state-change"
            >
              <div className="flex flex-col gap-gutter-md">
                <div className="w-12 h-12 rounded bg-navy text-gold flex items-center justify-center shrink-0">
                  <MaterialIcon name={service.icon} className="text-[24px]" />
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className={`font-headline ${service.titleClass} text-navy`}>
                    {service.title}
                  </h3>
                  <p
                    className={`font-body text-body-sm text-light-on-surface-variant ${service.descriptionClass}`}
                  >
                    {service.description}
                  </p>
                </div>
              </div>
              <footer className="pt-gutter-sm border-t border-light-surface-variant">
                <button
                  type="button"
                  onClick={() => onSelectLoanPreset(service.title)}
                  className="loan-learn-more inline-flex items-center gap-gutter-xs font-headline text-label-lg text-royal-blue hover:text-navy transition-colors duration-state-change"
                >
                  <span>Learn More</span>
                  <MaterialIcon name="arrow_forward" className="text-[18px]" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
