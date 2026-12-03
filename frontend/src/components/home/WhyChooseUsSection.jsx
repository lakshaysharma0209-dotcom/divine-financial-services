import { WHY_CHOOSE_US } from '../../data/siteContent';
import MaterialIcon from '../common/MaterialIcon';

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="py-section-md lg:py-section-lg bg-light-surface-container-lowest"
    >
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-label text-label-md text-royal-blue uppercase tracking-wider">
            Our Commitment
          </span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-navy text-balance">
            Why Choose Divine Financial Services?
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            Built on institutional rigor and personal accountability, we deliver clarity at every
            stage of your financial journey.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {WHY_CHOOSE_US.map((item) => (
            <article
              key={item.title}
              data-component-id="card-elevated"
              data-component-type="card"
              data-component-variant="elevated"
              className="h-full flex flex-col gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-low border border-light-outline-variant"
            >
              <div className="w-11 h-11 rounded bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                <MaterialIcon name={item.icon} className="text-[22px]" />
              </div>
              <h3 className={`font-headline ${item.titleClass} text-navy`}>{item.title}</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
