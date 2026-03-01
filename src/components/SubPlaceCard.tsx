import { Star, Clock, IndianRupee } from "lucide-react";
import GoogleMapsButton from "./GoogleMapsButton";
import type { SubPlace } from "@/hooks/useDestinations";

interface SubPlaceCardProps {
  place: SubPlace;
}

const SubPlaceCard = ({ place }: SubPlaceCardProps) => {
  const imageUrl = place.image && place.image !== "/placeholder.svg"
    ? place.image
    : `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=300&fit=crop`;

  return (
    <div className="rounded-2xl border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-40 overflow-hidden">
        <img
          src={imageUrl}
          alt={place.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).src = `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=400&h=300&fit=crop`;
          }}
        />
        {place.rating > 0 && (
          <div className="absolute top-2 right-2 flex items-center gap-1 bg-card/90 backdrop-blur-sm rounded-xl px-2 py-1">
            <Star className="w-3 h-3 text-primary fill-primary" />
            <span className="text-xs font-body font-bold text-foreground">{place.rating}</span>
          </div>
        )}
      </div>
      <div className="p-4 space-y-2">
        <h4 className="font-display font-bold text-foreground text-lg">{place.name}</h4>
        <p className="text-xs font-body text-muted-foreground line-clamp-2">{place.description}</p>
        <div className="flex flex-wrap gap-2 text-xs font-body text-muted-foreground">
          {place.entry_fee && (
            <span className="flex items-center gap-1 px-2 py-1 rounded-lg bg-muted">
              <IndianRupee className="w-3 h-3" /> {place.entry_fee}
            </span>
          )}
          {place.timings && (
            <span className="flex items-center gap-1 px-2 py-1 rounded-lg bg-muted">
              <Clock className="w-3 h-3" /> {place.timings}
            </span>
          )}
        </div>
        <GoogleMapsButton lat={place.lat} lon={place.lon} name={place.name} variant="directions" className="w-full justify-center text-xs py-2 mt-2" />
      </div>
    </div>
  );
};

export default SubPlaceCard;
