import { whoWeAreContent } from '../data/content';

export function WhoWeAre() {
  return (
    <section
      id="about"
      className="bg-[#F7F3EC] py-20 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D96B27]">
              {whoWeAreContent.eyebrow}
            </p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#1B2622] sm:text-4xl lg:text-[2.75rem]">
              {whoWeAreContent.heading}
            </h2>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-5 text-base leading-[1.8] text-[#5C6660] sm:text-[1.0625rem]">
              {whoWeAreContent.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[#1B2622]/10 pt-12 md:grid-cols-3">
          {whoWeAreContent.pillarsNote.map((item) => (
            <div key={item.title}>
              <h3 className="font-display text-lg font-semibold text-[#1B2622]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C6660]">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
