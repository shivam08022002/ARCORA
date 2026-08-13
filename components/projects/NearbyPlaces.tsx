import { NearbyPlace } from '@/types/project';
import { Footprints, Car } from 'lucide-react';

interface NearbyPlacesProps {
  nearby: NearbyPlace[];
  address: string;
  city: string;
  country: string;
}

export default function NearbyPlaces({ nearby, address, city, country }: NearbyPlacesProps) {
  return (
    <div className="py-8 my-4">
      <p className="eyebrow mb-2">Proximity & Access</p>
      <h3 className="font-display text-2xl font-bold text-cream mb-6">
        What&apos;s Nearby
      </h3>

      <p className="font-sans text-xs text-cream/60 mb-6">
        {address}, {city}, {country}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
        {nearby.map((place, i) => (
          <div
            key={i}
            className="p-5 rounded-2xl bg-forest-deep/60 border border-gold/20 flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between text-gold">
              {place.mode === 'walk' ? (
                <div className="flex items-center gap-1.5 text-[10px] font-sans font-semibold uppercase tracking-widest">
                  <Footprints size={14} /> Walk
                </div>
              ) : (
                <div className="flex items-center gap-1.5 text-[10px] font-sans font-semibold uppercase tracking-widest">
                  <Car size={14} /> Drive
                </div>
              )}
              <span className="font-display text-base font-bold text-cream">
                {place.minutes} min
              </span>
            </div>
            <p className="font-sans text-xs text-cream/80 font-medium">
              {place.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
