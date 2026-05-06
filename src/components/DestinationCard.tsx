import { motion } from "framer-motion";
import { MapPin, Star, Navigation } from "lucide-react";
import { useState, useEffect } from "react";
import { useGeolocation, getDistanceKm } from "@/hooks/useGeolocation";
import type { Destination } from "@/hooks/useDestinations";

interface DestinationCardProps {
  destination: Destination;
  index: number;
  onClick: () => void;
}

const weatherChipColor: Record<string, string> = {
  Hot: "bg-orange-100 text-orange-700",
  Cold: "bg-blue-100 text-blue-700",
  Moderate: "bg-emerald-100 text-emerald-700",
  Coastal: "bg-cyan-100 text-cyan-700",
};

const DestinationCard = ({ destination, index, onClick }: DestinationCardProps) => {
  const { position } = useGeolocation();
  const distance = position ? getDistanceKm(position.lat, position.lon, destination.lat, destination.lon) : null;

  const photos = (destination.photos && destination.photos.length > 0
    ? destination.photos
    : destination.image && destination.image !== "/placeholder.svg"
      ? [destination.image]
      : [`https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=600&fit=crop`]
  ).slice(0, 5);

  const [photoIdx, setPhotoIdx] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (photos.length <= 1) return;
    const t = setInterval(() => setPhotoIdx((p) => (p + 1) % photos.length), 3500 + index * 200);
    return () => clearInterval(t);
  }, [photos.length, index]);

  // pseudo rating from name hash for stability
  const rating = (4.4 + ((destination.name.charCodeAt(0) % 6) / 10)).toFixed(1);
  const weatherClass = weatherChipColor[destination.weather_category] || "bg-muted text-muted-foreground";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.4), duration: 0.4 }}
      onClick={onClick}
      className="group cursor-pointer rounded-2xl overflow-hidden border bg-card card-glow-general transition-all duration-300 hover:-translate-y-1"
    >
      <div className="relative h-56 overflow-hidden bg-muted">
        {!loaded && <div className="absolute inset-0 img-skeleton" />}
        {photos.map((src, i) => (
          <img
            key={src + i}
            src={src}
            alt={`${destination.name} photo ${i + 1}`}
            loading="lazy"
            onLoad={() => i === 0 && setLoaded(true)}
            onError={(e) => {
              (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=800&h=600&fit=crop`;
            }}
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 group-hover:scale-105 ${
              i === photoIdx ? "opacity-100" : "opacity-0"
            }`}
            style={{ transition: "opacity 0.7s, transform 0.6s" }}
          />
        ))}

        <span className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold ${weatherClass}`}>
          {destination.weather_category}
        </span>

        <div className="absolute top-3 right-3 flex items-center gap-1 bg-card/95 backdrop-blur-md rounded-full px-2.5 py-1 shadow">
          <Star className="w-3.5 h-3.5 text-accent fill-accent" />
          <span className="text-xs font-bold text-foreground">{rating}</span>
        </div>

        {photos.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
            {photos.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all ${i === photoIdx ? "bg-primary-foreground w-5" : "bg-primary-foreground/50 w-1.5"}`}
              />
            ))}
          </div>
        )}

        <div className="absolute bottom-3 right-3 flex flex-wrap gap-1.5 max-w-[60%] justify-end">
          <span className="px-2.5 py-1 rounded-full bg-foreground/65 backdrop-blur-sm text-primary-foreground text-[10px] font-bold uppercase tracking-wider">
            {destination.category}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-2.5">
        <h3 className="text-lg font-bold text-foreground leading-tight">{destination.name}</h3>
        <p className="flex items-center gap-1 text-sm text-muted-foreground">
          <MapPin className="w-3.5 h-3.5 text-primary" />
          {destination.state}
          {distance !== null && (
            <span className="ml-auto inline-flex items-center gap-1 text-xs">
              <Navigation className="w-3 h-3" /> {distance} km
            </span>
          )}
        </p>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{destination.description}</p>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <span className="text-xs font-semibold text-foreground">{destination.budget}</span>
          <span className="text-xs font-bold text-primary">View Details →</span>
        </div>
      </div>
    </motion.article>
  );
};

export default DestinationCard;
