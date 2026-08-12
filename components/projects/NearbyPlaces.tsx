import { NearbyPlace } from '@/types/project';

interface NearbyPlacesProps {
  nearby: NearbyPlace[];
  address: string;
  city: string;
  country: string;
}

export default function NearbyPlaces({ nearby, address, city, country }: NearbyPlacesProps) {
  return (
    <div className="border border-grey-200 p-8 md:p-10 my-8">
      <div className="mb-6 pb-6 border-b border-grey-200">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-2">
          Location & Access
        </p>
        <p className="font-serif text-xl md:text-2xl text-black">
          {address}
        </p>
        <p className="text-xs text-grey-500 font-light mt-1">
          {city}, {country}
        </p>
      </div>

      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-grey-400 mb-4">
          Nearby Access & Proximity
        </p>
        <div className="flex flex-wrap gap-3">
          {nearby.map((place, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-2 border border-grey-200 px-4 py-2 text-xs font-light"
            >
              <span className="text-black font-medium">{place.name}</span>
              <span className="text-grey-400">•</span>
              <span className="text-grey-500 uppercase text-[10px] font-mono">
                {place.minutes} min {place.mode}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
