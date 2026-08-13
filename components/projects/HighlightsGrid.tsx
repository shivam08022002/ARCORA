import Image from 'next/image';
import { ProjectHighlight } from '@/types/project';

interface HighlightsGridProps {
  highlights: ProjectHighlight[];
}

export default function HighlightsGrid({ highlights }: HighlightsGridProps) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 py-8">
      {highlights.map((item, index) => {
        const isWide = index % 3 === 0;
        const colSpan = isWide ? 'lg:col-span-8' : 'lg:col-span-4';

        return (
          <div
            key={index}
            className={`${colSpan} group space-y-4 bg-forest-deep/80 p-6 rounded-[28px] border border-gold/25 shadow-xl`}
          >
            <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden bg-forest-deep border border-gold/15">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="space-y-1">
              <span className="eyebrow text-gold text-[10px]">Highlight 0{index + 1}</span>
              <h3 className="font-display text-xl font-bold text-cream mt-1">
                {item.title}
              </h3>
              <p className="font-sans text-xs font-light text-cream/75 leading-relaxed">
                {item.blurb}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
