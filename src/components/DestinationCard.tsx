import { motion } from "framer-motion";
import { MapPin, Thermometer } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import type { Destination } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
  index: number;
  onClick: () => void;
}

const DestinationCard = ({ destination, index, onClick }: DestinationCardProps) => {
  const { data: weather } = useWeather(destination.lat, destination.lon);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      onClick={onClick}
      className="group cursor-pointer rounded-2xl overflow-hidden border border-border bg-card transition-all duration-300 hover:shadow-[var(--shadow-card-hover)] hover:-translate-y-1"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />

        {/* Weather badge */}
        {weather && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-card/90 backdrop-blur-sm rounded-full px-3 py-1.5 text-sm font-body font-medium text-foreground">
            <span>{weather.icon}</span>
            <span>{weather.temperature}°C</span>
          </div>
        )}

        {/* Name overlay */}
        <div className="absolute bottom-3 left-3">
          <h3 className="text-xl font-display font-bold text-card">{destination.name}</h3>
          <div className="flex items-center gap-1 text-card/80 text-sm font-body">
            <MapPin className="w-3 h-3" />
            {destination.state}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <p className="text-sm font-body text-muted-foreground line-clamp-2">{destination.description}</p>

        <div className="flex flex-wrap gap-1.5">
          <span className="inline-block px-2 py-0.5 rounded-full text-xs font-body font-medium bg-primary/10 text-primary">
            {destination.weatherCategory}
          </span>
          <span className="inline-block px-2 py-0.5 rounded-full text-xs font-body font-medium bg-secondary/10 text-secondary">
            {destination.budget}
          </span>
          {destination.interests.map((i) => (
            <span
              key={i}
              className="inline-block px-2 py-0.5 rounded-full text-xs font-body font-medium bg-accent/10 text-accent"
            >
              {i}
            </span>
          ))}
        </div>

        {weather && (
          <div className="flex items-center gap-3 pt-2 border-t border-border text-xs font-body text-muted-foreground">
            <div className="flex items-center gap-1">
              <Thermometer className="w-3 h-3" />
              {weather.description}
            </div>
            <span>💧 {weather.humidity}%</span>
            <span>💨 {weather.windSpeed} km/h</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default DestinationCard;
