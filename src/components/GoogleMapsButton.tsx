import { MapPin, Navigation } from "lucide-react";

interface GoogleMapsButtonProps {
  lat: number;
  lon: number;
  name: string;
  variant?: "directions" | "view";
  className?: string;
}

const GoogleMapsButton = ({ lat, lon, name, variant = "directions", className = "" }: GoogleMapsButtonProps) => {
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lon}&destination_place_id=&travelmode=driving`;
  const viewUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}&query_place_id=`;

  const url = variant === "directions" ? directionsUrl : viewUrl;
  const Icon = variant === "directions" ? Navigation : MapPin;
  const label = variant === "directions" ? "Get Directions" : "View on Map";

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-primary text-primary-foreground font-body font-bold text-sm hover:opacity-90 transition-opacity shadow-lg ${className}`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </a>
  );
};

export default GoogleMapsButton;
