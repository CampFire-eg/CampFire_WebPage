import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { faqContent } from '../data/content';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section
      id="faq"
      className="bg-[#F7F3EC] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-left sm:text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D96B27]">
            {faqContent.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#1B2622] sm:text-4xl">
            {faqContent.heading}
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#1B2622]/12 border-y border-[#1B2622]/12">
          {faqContent.items.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleIndex(index)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors hover:text-[#D96B27] focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D96B27]"
                  >
                    <span className="font-display text-lg font-medium leading-snug text-[#1B2622] sm:text-xl">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#5C6660] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#D96B27]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-6 pr-4 sm:pr-10"
                >
                  <p className="text-base leading-[1.75] text-[#5C6660]">
                    {item.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
