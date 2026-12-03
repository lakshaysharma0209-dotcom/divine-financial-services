import MaterialIcon from '../common/MaterialIcon';

const PILLARS = [
  {
    icon: 'flag',
    iconBgClass: 'bg-navy text-gold',
    title: 'Our Mission',
    description:
      'To simplify access to structured credit and empower borrowers and lending partners through honest guidance, thorough documentation support, and compliant financial services.',
  },
  {
    icon: 'visibility',
    iconBgClass: 'bg-royal-blue text-light-on-secondary',
    title: 'Our Vision',
    description:
      'To be the most trusted financial consultancy and ethical recovery partner, recognized for institutional integrity, clarity, and lasting client relationships.',
  },
  {
    icon: 'verified_user',
    iconBgClass: 'bg-gold-soft text-on-gold-soft',
    title: 'Why Choose Us',
    description:
      'We combine deep lending network expertise with dedicated one-on-one support—ensuring tailored terms for borrowers and respectful, compliant resolution for lenders.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-section-md lg:py-section-lg bg-light-surface-container-lowest">
      <div className="max-w-7xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-6 reveal-on-scroll">
            <div className="relative rounded-lg overflow-hidden border border-light-outline-variant shadow-md">
              <img
                src="https://lh3.googleusercontent.com/aida/ALJJyrCMMdLGf9M7bH7q0LAgj959GTmpS5cABp_10T_elvvJJxZA_hIN1hxYF-ubQkwexB8fIfelmTJT6nQ8p4dY-Hp5d8QHvDsyppdQBIg91YHgeufufH9vF908aoq6stTIkCTPLJPcAKiJ23xn39LYZZbCMtc1H6ggWuuEO7SKsJcttg8EDHO3TuTxz7d5w-4kglpW3PJ49lJj32WSVwEa0h9FE-9WtPm67e0u19GjAbHbAW2hPShFr9oHE8pQ"
                alt="Financial advisor consulting with clients at Divine Financial Services"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="p-gutter-md bg-navy text-light-on-primary flex items-center justify-between gap-gutter-md">
                <div className="flex items-center gap-gutter-sm">
                  <MaterialIcon name="handshake" className="text-gold text-[24px]" />
                  <span className="font-headline text-title-md">
                    Transparent Advisory &amp; Ethical Stewardship
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-gutter-lg reveal-on-scroll">
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-md text-royal-blue uppercase tracking-wider">
                About Divine Financial Services
              </span>
              <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-navy text-balance">
                Who We Are
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                Divine Financial Services is committed to providing reliable, transparent, and
                customer-oriented financial solutions. We assist individuals, entrepreneurs, and
                businesses in finding suitable loan options while also offering professional loan
                recovery support.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-gutter-md">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="p-gutter-md rounded-md bg-light-surface-container-low border border-light-outline-variant flex items-start gap-gutter-md"
                >
                  <div
                    className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${pillar.iconBgClass}`}
                  >
                    <MaterialIcon name={pillar.icon} className="text-[20px]" />
                  </div>
                  <div className="flex flex-col gap-gutter-xs">
                    <h3 className="font-headline text-title-md text-navy">{pillar.title}</h3>
                    <p className="font-body text-body-sm text-light-on-surface-variant">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
