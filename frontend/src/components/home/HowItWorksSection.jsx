import { HOW_IT_WORKS_STEPS } from '../../data/siteContent';
import MaterialIcon from '../common/MaterialIcon';

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-section-md lg:py-section-lg bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="text-center max-w-2xl mx-auto flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-label text-label-md text-royal-blue uppercase tracking-wider">
            Simple 4-Step Process
          </span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-navy text-balance">
            How It Works
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
            From initial inquiry to final follow-up, our structured workflow keeps your financial
            application moving smoothly.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          <div
            className="hidden lg:block absolute top-11 left-[12.5%] right-[12.5%] h-0.5 bg-light-outline-variant"
            aria-hidden="true"
          />

          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative flex flex-col items-center text-center gap-gutter-md p-gutter-lg rounded-md bg-light-surface-container-lowest border border-light-outline-variant shadow-sm"
            >
              <div
                className={`relative z-10 w-14 h-14 rounded-full flex items-center justify-center border-4 border-light-surface-container-lowest shadow-sm ${
                  item.isFinal ? 'bg-gold text-on-gold-soft' : 'bg-navy text-gold'
                }`}
              >
                <MaterialIcon name={item.icon} className="text-[24px]" />
              </div>
              <span className="font-mono text-mono-md text-royal-blue">{item.step}</span>
              <h3 className="font-headline text-title-md text-navy">{item.title}</h3>
              <p className="font-body text-body-sm text-light-on-surface-variant text-balance">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
