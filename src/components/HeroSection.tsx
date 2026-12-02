import { ArrowRight } from 'lucide-react';
import { HERO_MEDIA } from '../data/catalog';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onOrderClick: () => void;
}

export function HeroSection({ onOrderClick }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
      aria-labelledby="hero-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left asymmetric editorial copy column */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="space-y-6 lg:space-y-8 lg:pr-6 pt-1 lg:pt-4">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm font-medium text-[#455F88] tracking-normal">
                <span className="whitespace-nowrap">Morning Batch</span>
                <span aria-hidden="true" className="text-[#16386B]/30">
                  ·
                </span>
                <span className="whitespace-nowrap">Bottled 04:00 Daily</span>
                <span aria-hidden="true" className="text-[#16386B]/30">
                  ·
                </span>
                <span className="whitespace-nowrap">Single-Origin Dairy</span>
              </p>

              <h1
                id="hero-heading"
                className="text-[clamp(2.4rem,4.7vw,4.25rem)] font-bold tracking-[-0.03em] leading-[1.06] text-[#16386B] text-balance"
              >
                Pure Daily Freshness, Delivered at Dawn
              </h1>

              <p className="text-base sm:text-lg leading-[1.65] text-[#455F88] max-w-[52ch]">
                Artisanal single-origin whole cow milk, gently vat-pasteurized at low temperature
                before sunrise and sealed in chilled, reusable glass bottles for your morning table.
              </p>

              <div className="flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
                <button
                  type="button"
                  onClick={onOrderClick}
                  className="inline-flex items-center justify-center gap-2.5 min-h-[48px] px-7 py-3.5 rounded-lg bg-[#16386B] text-white text-sm sm:text-base font-medium hover:bg-[#0E274D] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Order Morning Batch</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <a
                  href="#standards"
                  className="inline-flex items-center gap-2 min-h-[48px] px-2 text-sm sm:text-base font-medium text-[#16386B] hover:text-[#0E274D] underline underline-offset-4 decoration-[#16386B]/30 hover:decoration-[#16386B] transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Purity Standards
                </a>
              </div>
            </div>

            {/* Structured Swiss specification strip */}
            <dl className="mt-12 lg:mt-16 pt-6 border-t border-[#16386B]/14 grid grid-cols-3 gap-3 sm:gap-8">
              <div>
                <dt className="text-xs font-medium text-[#455F88]">Dawn Window</dt>
                <dd className="mt-1 text-xs sm:text-base font-semibold text-[#16386B] tabular-nums whitespace-nowrap">
                  05:30 – 07:30
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#455F88]">Vat Pasteurized</dt>
                <dd className="mt-1 text-xs sm:text-base font-semibold text-[#16386B] tabular-nums whitespace-nowrap">
                  63°C / 30 min
                </dd>
              </div>
              <div>
                <dt className="text-xs font-medium text-[#455F88]">Packaging</dt>
                <dd className="mt-1 text-xs sm:text-base font-semibold text-[#16386B] whitespace-nowrap">
                  Reusable Glass
                </dd>
              </div>
            </dl>
          </div>

          {/* Right framed bottle visual showcase */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="bg-white border border-[#16386B]/14 rounded-2xl p-3 flex flex-col h-full">
              <div className="rounded-xl overflow-hidden bg-[#EFEAE0] aspect-[3/4] lg:aspect-auto lg:flex-1 lg:min-h-[460px]">
                <SafeImage
                  src={HERO_MEDIA.image}
                  alt={HERO_MEDIA.alt}
                  fallbackLabel="Lilywhites Milk — Dawn Glass Bottle"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <figcaption className="pt-3.5 pb-1 px-1.5 flex items-center justify-between gap-4 text-xs text-[#455F88]">
                <span className="font-semibold text-[#16386B] tabular-nums">
                  {HERO_MEDIA.batchLabel}
                </span>
                <span className="tabular-nums text-right">{HERO_MEDIA.caption}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
