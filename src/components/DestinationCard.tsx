import { motion } from "framer-motion";
import { MapPin, Navigation } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { useGeolocation, getDistanceKm } from "@/hooks/useGeolocation";
import type { Destination } from "@/hooks/useDestinations";

interface DestinationCardProps {
  destination: Destination;
  index: number;
  onClick: () => void;
}

const categoryGlowMap: Record<string, string> = {
  Beach: "card-glow-beach",
  Hill: "card-glow-hill",
  Heritage: "card-glow-heritage",
  Temple: "card-glow-temple",
  Adventure: "card-glow-adventure",
  Wildlife: "card-glow-wildlife",
  Spiritual: "card-glow-spiritual",
  Desert: "card-glow-desert",
  Lake: "card-glow-lake",
  General: "card-glow-general",
};

const DestinationCard = ({ destination, index, onClick }: DestinationCardProps) => {
  const { data: weather } = useWeather(destination.lat, destination.lon);
  const { position } = useGeolocation();
  const distance = position ? getDistanceKm(position.lat, position.lon, destination.lat, destination.lon) : null;

  const imageUrl = destination.image && destination.image !== '/placeholder.svg'
    ? destination.image
    : `https://source.unsplash.com/600x400/?${encodeURIComponent(destination.name + ' India travel')}`;

  const glowClass = categoryGlowMap[destination.category] || categoryGlowMap.General;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.03, 0.5), duration: 0.5 }}
      onClick={onClick}
      className={`group cursor-pointer rounded-3xl overflow-hidden border-2 bg-card shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2 relative z-10 ${glowClass}`}
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <img
          src={imageUrl}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=600&h=400&fit=crop`;
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

        {/* Weather badge */}
        {weather && (
          <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-card/95 backdrop-blur-md rounded-2xl px-3 py-2 text-sm font-body font-bold text-foreground shadow-lg">
            <span className="text-lg">{weather.icon}</span>
            <span>{weather.temperature}°C</span>
          </div>
        )}

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="px-3 py-1.5 rounded-xl bg-primary/90 backdrop-blur-sm text-primary-foreground text-xs font-body font-bold uppercase tracking-wider">
            {destination.category}
          </span>
        </div>

        {/* Name overlay */}
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="text-2xl font-display font-bold text-primary-foreground drop-shadow-lg leading-tight">{destination.name}</h3>
          <div className="flex items-center gap-3 mt-1">
            <span className="flex items-center gap-1 text-primary-foreground/80 text-sm font-body">
              <MapPin className="w-3.5 h-3.5" />
              {destination.state}
            </span>
            {distance !== null && (
              <span className="flex items-center gap-1 text-primary-foreground/70 text-xs font-body">
                <Navigation className="w-3 h-3" />
                {distance} km
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-3">
        <p className="text-sm font-body text-muted-foreground line-clamp-2 leading-relaxed">{destination.description}</p>

        <div className="flex flex-wrap gap-1.5">
          <span className="inline-block px-2.5 py-1 rounded-xl text-xs font-body font-bold bg-primary/10 text-primary">
            {destination.weather_category}
          </span>
          <span className="inline-block px-2.5 py-1 rounded-xl text-xs font-body font-bold bg-secondary/10 text-secondary">
            {destination.budget}
          </span>
          {(destination.interests || []).slice(0, 2).map((i) => (
            <span
              key={i}
              className="inline-block px-2.5 py-1 rounded-xl text-xs font-body font-bold bg-accent/10 text-accent"
            >
              {i}
            </span>
          ))}
        </div>

        {weather && (
          <div className="flex items-center gap-3 pt-3 border-t border-border text-xs font-body text-muted-foreground">
            <span>{weather.description}</span>
            <span>💧 {weather.humidity}%</span>
            <span>💨 {weather.windSpeed} km/h</span>
          </div>
        )}

        <a
          href={`https://www.google.com/maps/dir/?api=1&destination=${destination.lat},${destination.lon}&travelmode=driving`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="flex items-center justify-center gap-1.5 w-full mt-3 py-2.5 rounded-xl bg-primary/10 text-primary text-xs font-body font-bold hover:bg-primary/20 transition-colors"
        >
          <Navigation className="w-3.5 h-3.5" /> Get Directions
        </a>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
