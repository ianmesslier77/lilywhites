import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/catalog';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 lg:py-28 border-t border-[#16386B]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left editorial intro */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm font-medium text-[#455F88]">Storage &amp; Shelf Life</p>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#16386B] text-balance"
            >
              Caring for fresh, living milk at home.
            </h2>
            <p className="text-base leading-relaxed text-[#455F88] max-w-[42ch]">
              Because we bottle daily without preservatives or ultra-high heat, keeping each bottle
              cold and shaded preserves its naturally sweet cream profile.
            </p>
            <dl className="pt-4 border-t border-[#16386B]/12 grid grid-cols-2 gap-6 max-w-sm">
              <div>
                <dt className="text-xs font-medium text-[#455F88]">Ideal Storage</dt>
                <dd className="mt-1 text-sm font-semibold text-[#16386B] tabular-nums">
                  2°C – 4°C Interior
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#455F88]">Unopened Life</dt>
                <dd className="mt-1 text-sm font-semibold text-[#16386B] tabular-nums">
                  3 – 4 Days Chilled
                </dd>
              </div>
            </dl>
          </div>

          {/* Right minimalist hairline accordion */}
          <div className="lg:col-span-7 border-t border-[#16386B]/14">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;
              const triggerId = `faq-trigger-${item.id}`;

              return (
                <div key={item.id} className="border-b border-[#16386B]/14">
                  <h3>
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggleItem(item.id)}
                      className="w-full py-5 sm:py-6 flex items-start justify-between gap-6 text-left group cursor-pointer"
                    >
                      <span className="space-y-1">
                        <span className="block text-xs font-medium text-[#455F88]">
                          {item.meta}
                        </span>
                        <span className="block text-base sm:text-lg font-semibold text-[#16386B] group-hover:text-[#0E274D] transition-colors">
                          {item.question}
                        </span>
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-[#16386B] shrink-0 mt-1 transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : 'rotate-0'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className="pb-6 pr-8 text-[15px] leading-[1.7] text-[#455F88]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
