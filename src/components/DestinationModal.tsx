import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Calendar, Lightbulb, UtensilsCrossed, Landmark, Thermometer } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import type { Destination } from "@/data/destinations";

interface DestinationModalProps {
  destination: Destination | null;
  open: boolean;
  onClose: () => void;
}

const DestinationModal = ({ destination, open, onClose }: DestinationModalProps) => {
  if (!destination) return null;

  const { data: weather } = useWeather(destination.lat, destination.lon);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0 bg-card border-border">
        {/* Hero image */}
        <div className="relative h-56 md:h-72">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
          <div className="absolute bottom-4 left-6">
            <h2 className="text-3xl font-display font-bold text-card drop-shadow-lg">{destination.name}</h2>
            <div className="flex items-center gap-1.5 text-card/90 font-body text-sm">
              <MapPin className="w-4 h-4" />
              {destination.state}
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 space-y-6">
          <DialogHeader className="p-0">
            <DialogTitle className="sr-only">{destination.name}</DialogTitle>
          </DialogHeader>

          {/* Live Weather */}
          {weather && (
            <div className="flex items-center gap-4 p-4 rounded-xl bg-primary/5 border border-primary/10">
              <span className="text-4xl">{weather.icon}</span>
              <div>
                <p className="text-2xl font-display font-bold text-foreground">{weather.temperature}°C</p>
                <p className="text-sm font-body text-muted-foreground">{weather.description}</p>
              </div>
              <div className="ml-auto text-right text-sm font-body text-muted-foreground space-y-1">
                <div className="flex items-center gap-1"><Thermometer className="w-3 h-3" /> Humidity: {weather.humidity}%</div>
                <div>Wind: {weather.windSpeed} km/h</div>
              </div>
            </div>
          )}

          <p className="font-body text-foreground leading-relaxed">{destination.description}</p>

          {/* Attractions */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground mb-3">
              <Landmark className="w-5 h-5 text-primary" /> Famous Attractions
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {destination.attractions.map((a) => (
                <div key={a} className="px-3 py-2 rounded-lg bg-muted text-sm font-body text-foreground">
                  {a}
                </div>
              ))}
            </div>
          </div>

          {/* Cuisine */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground mb-3">
              <UtensilsCrossed className="w-5 h-5 text-accent" /> Local Cuisine
            </h3>
            <div className="flex flex-wrap gap-2">
              {destination.cuisine.map((c) => (
                <span key={c} className="px-3 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-body font-medium">
                  {c}
                </span>
              ))}
            </div>
          </div>

          {/* Best Time */}
          <div className="flex items-start gap-3 p-4 rounded-xl bg-secondary/5 border border-secondary/10">
            <Calendar className="w-5 h-5 text-secondary mt-0.5" />
            <div>
              <h4 className="font-body font-semibold text-foreground">Best Time to Visit</h4>
              <p className="text-sm font-body text-muted-foreground">{destination.bestTime}</p>
            </div>
          </div>

          {/* Tips */}
          <div>
            <h3 className="flex items-center gap-2 text-lg font-display font-semibold text-foreground mb-3">
              <Lightbulb className="w-5 h-5 text-primary" /> Travel Tips
            </h3>
            <ul className="space-y-2">
              {destination.tips.map((t, i) => (
                <li key={i} className="flex items-start gap-2 text-sm font-body text-muted-foreground">
                  <span className="text-primary mt-0.5">•</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default DestinationModal;
