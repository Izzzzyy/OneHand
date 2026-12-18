import { MARQUEE_ITEMS } from '../config/site';
import { StarFourPoint } from './BrandSvg';

export function ValueMarquee() {
  const renderItems = (keyPrefix: string) =>
    MARQUEE_ITEMS.map((item) => (
      <span
        key={`${keyPrefix}-${item}`}
        className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] text-black"
      >
        <span>{item}</span>
        <StarFourPoint size={12} className="text-black shrink-0" />
      </span>
    ));

  return (
    <div
      aria-label="Capacidades principales"
      className="border-y border-[#E5E5E5] bg-[#F5F5F5]/65 overflow-hidden py-3.5 sm:py-4 select-none"
    >
      <div className="animate-oh-marquee">
        <div className="flex items-center shrink-0">{renderItems('a')}</div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderItems('b')}
        </div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderItems('c')}
        </div>
        <div className="flex items-center shrink-0" aria-hidden="true">
          {renderItems('d')}
        </div>
      </div>
    </div>
  );
}
