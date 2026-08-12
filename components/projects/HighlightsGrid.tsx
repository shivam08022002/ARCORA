import Image from 'next/image';
import { ProjectHighlight } from '@/types/project';

interface HighlightsGridProps {
  highlights: ProjectHighlight[];
}

export default function HighlightsGrid({ highlights }: HighlightsGridProps) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 my-12">
      {highlights.map((item, idx) => {
        // Asymmetric arrangement for highlights
        const colSpan = idx % 2 === 0 ? 'md:col-span-7' : 'md:col-span-5 md:mt-12';
        const aspect = idx % 2 === 0 ? 'aspect-[16/10]' : 'aspect-[4/5]';

        return (
          <div key={idx} className={`${colSpan} group`}>
            <div className={`relative w-full ${aspect} bg-grey-100 mb-6 overflow-hidden`}>
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
            <div className="max-w-md">
              <span className="text-[10px] font-mono text-grey-400 block mb-2">
                DETAIL 0{idx + 1}
              </span>
              <h4 className="font-serif text-xl md:text-2xl mb-3 text-black">
                {item.title}
              </h4>
              <p className="text-xs md:text-sm font-light text-grey-500 leading-relaxed">
                {item.blurb}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
