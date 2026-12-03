import { useState } from 'react';
import { FAQS } from '../../data/siteContent';
import MaterialIcon from '../common/MaterialIcon';

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(() =>
    Math.max(
      0,
      FAQS.findIndex((faq) => faq.defaultOpen)
    )
  );

  return (
    <section id="faq" className="py-section-md lg:py-section-lg bg-light-surface">
      <div className="max-w-4xl mx-auto px-gutter-md sm:px-gutter-lg lg:px-gutter-xl">
        <div className="text-center flex flex-col gap-gutter-sm mb-gutter-xl">
          <span className="font-label text-label-md text-royal-blue uppercase tracking-wider">
            Common Questions
          </span>
          <h2 className="font-headline text-headline-xl-mobile lg:text-headline-xl text-navy text-balance">
            Frequently Asked Questions
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Clear answers about our loan consultancy, documentation, turnaround times, and recovery
            services.
          </p>
        </div>

        <div
          data-component-id="accordion-group"
          data-component-type="accordion"
          data-component-variant="group"
          className="flex flex-col gap-gutter-sm"
        >
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <details
                key={faq.question}
                open={isOpen}
                className="group rounded-md border border-light-outline-variant bg-light-surface-container-lowest overflow-hidden"
              >
                <summary
                  onClick={(e) => {
                    e.preventDefault();
                    setOpenIndex((prev) => (prev === index ? -1 : index));
                  }}
                  aria-expanded={isOpen}
                  className="flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md cursor-pointer list-none font-headline text-title-md text-navy hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal-blue transition-colors duration-state-change"
                >
                  <span>{faq.question}</span>
                  <MaterialIcon
                    name="expand_more"
                    className="text-[22px] text-royal-blue transition-transform duration-accordion-toggle group-open:rotate-180 shrink-0"
                  />
                </summary>
                <div className="px-gutter-lg pb-gutter-md pt-gutter-xs border-t border-light-surface-variant">
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {faq.answer}
                  </p>
                </div>
              </details>
            );
          })}
        </div>
      </div>
    </section>
  );
}
