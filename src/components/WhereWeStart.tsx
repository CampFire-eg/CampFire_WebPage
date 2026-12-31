import { MapPin } from 'lucide-react';
import { whereWeStartContent } from '../data/content';

export function WhereWeStart() {
  return (
    <section className="bg-[#EFE8DC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D96B27]">
            {whereWeStartContent.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.02em] text-[#1B2622] sm:text-4xl">
            {whereWeStartContent.heading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {whereWeStartContent.regions.map((region) => (
            <article
              key={region.name}
              className={`rounded-2xl p-6 transition-colors sm:p-7 ${
                region.primary
                  ? 'bg-[#10211D] text-[#F7F3EC] shadow-md'
                  : 'border border-[#1B2622]/10 bg-[#F7F3EC]/70 text-[#1B2622]/80'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                    region.primary
                      ? 'bg-[#D96B27] text-white'
                      : 'bg-[#1B2622]/8 text-[#5C6660]'
                  }`}
                >
                  {region.primary && <MapPin className="h-3.5 w-3.5" aria-hidden="true" />}
                  {region.status}
                </span>
              </div>

              <h3
                className={`mt-5 font-display text-2xl font-semibold ${
                  region.primary ? 'text-[#F7F3EC]' : 'text-[#1B2622]/75'
                }`}
              >
                {region.name}
              </h3>
              <p
                className={`mt-2.5 text-sm leading-relaxed ${
                  region.primary ? 'text-[#F7F3EC]/80' : 'text-[#5C6660]'
                }`}
              >
                {region.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
