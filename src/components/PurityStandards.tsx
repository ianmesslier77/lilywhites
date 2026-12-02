import { PURITY_STANDARDS } from '../data/catalog';

export function PurityStandards() {
  return (
    <section
      id="standards"
      aria-labelledby="standards-heading"
      className="py-20 lg:py-28 border-t border-[#16386B]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end mb-12 lg:mb-16">
          <div className="lg:col-span-7 space-y-3">
            <p className="text-sm font-medium text-[#455F88]">Purity Standards</p>
            <h2
              id="standards-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#16386B] text-balance"
            >
              Nothing added, nothing scalded, nothing rushed.
            </h2>
          </div>
          <p className="lg:col-span-5 text-base leading-relaxed text-[#455F88] max-w-[46ch]">
            Every morning harvest follows three unhurried dairy rules designed to keep real whole
            milk tasting the way it should—clean, cold, and naturally sweet.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {PURITY_STANDARDS.map((item) => (
            <article
              key={item.index}
              className="bg-white border border-[#16386B]/14 rounded-2xl p-7 lg:p-8 flex flex-col justify-between"
            >
              <div>
                <span className="block text-sm font-semibold text-[#455F88] tabular-nums mb-5">
                  {item.index}
                </span>
                <h3 className="text-xl font-bold tracking-[-0.015em] leading-snug text-[#16386B] mb-3.5 text-balance">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-[1.65] text-[#455F88]">
                  {item.description}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-[#16386B]/12 flex items-baseline justify-between gap-4">
                <span className="text-xs font-medium text-[#455F88]">{item.metricLabel}</span>
                <span className="text-sm font-semibold text-[#16386B] tabular-nums">
                  {item.metricValue}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
