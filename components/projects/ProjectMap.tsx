interface ProjectMapProps {
  coordinates: { lat: number; lng: number };
  city: string;
  title: string;
}

export default function ProjectMap({ coordinates, city, title }: ProjectMapProps) {
  const bbox = `${coordinates.lng - 0.015},${coordinates.lat - 0.015},${coordinates.lng + 0.015},${coordinates.lat + 0.015}`;
  const embedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${coordinates.lat},${coordinates.lng}`;

  return (
    <div className="py-6">
      <div className="relative w-full aspect-[21/9] min-h-[300px] rounded-[24px] overflow-hidden border border-gold/20 bg-forest-deep shadow-xl">
        <iframe
          title={`Map location for ${title} in ${city}`}
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          src={embedUrl}
          className="w-full h-full filter grayscale contrast-125 opacity-80 invert"
        />
        <div className="absolute bottom-4 left-4 bg-forest-deep/90 backdrop-blur-md px-4 py-2 rounded-full border border-gold/30 text-[10px] font-sans text-cream">
          <span className="text-gold font-semibold uppercase tracking-widest mr-2">Location:</span>
          {coordinates.lat.toFixed(4)}° N, {coordinates.lng.toFixed(4)}° E ({city})
        </div>
      </div>
    </div>
  );
}
