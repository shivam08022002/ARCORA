interface ProjectMapProps {
  coordinates: { lat: number; lng: number };
  city: string;
  title: string;
}

export default function ProjectMap({ coordinates, city, title }: ProjectMapProps) {
  // Using OpenStreetMap iframe embed for clean, zero-key rendering
  const bboxDelta = 0.02;
  const left = coordinates.lng - bboxDelta;
  const bottom = coordinates.lat - bboxDelta;
  const right = coordinates.lng + bboxDelta;
  const top = coordinates.lat + bboxDelta;

  const osmUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${left}%2C${bottom}%2C${right}%2C${top}&layer=mapnik&marker=${coordinates.lat}%2C${coordinates.lng}`;

  return (
    <div className="my-12">
      <div className="relative w-full h-[400px] bg-grey-100 border border-grey-200 overflow-hidden">
        <iframe
          title={`Map location of ${title}`}
          width="100%"
          height="100%"
          frameBorder="0"
          scrolling="no"
          src={osmUrl}
          className="grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition-all duration-500"
        />
        <div className="absolute bottom-4 left-4 bg-black text-white text-[10px] uppercase font-mono px-3 py-1.5 z-10">
          {city} • {coordinates.lat.toFixed(4)}° N, {coordinates.lng.toFixed(4)}° E
        </div>
      </div>
    </div>
  );
}
