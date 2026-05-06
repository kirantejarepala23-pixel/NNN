import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, MapPin, Calendar, Lightbulb, UtensilsCrossed, Landmark, Thermometer, Navigation, ShoppingBag, IndianRupee, Wind, Droplets, Map } from "lucide-react";
import { useWeather } from "@/hooks/useWeather";
import { useGeolocation, getDistanceKm } from "@/hooks/useGeolocation";
import { useDestination, useSubPlaces } from "@/hooks/useDestinations";
import GoogleMapsButton from "@/components/GoogleMapsButton";
import ConnectivityWarning from "@/components/ConnectivityWarning";
import LuggageSuggestion from "@/components/LuggageSuggestion";
import SubPlaceCard from "@/components/SubPlaceCard";
import HeroCarousel from "@/components/HeroCarousel";
import TravelBanner from "@/components/TravelBanner";
import FloatingDecorations from "@/components/FloatingDecorations";
import CurrencyConverter from "@/components/CurrencyConverter";
import NavBar from "@/components/NavBar";

// Category-based gradient backgrounds for destination detail pages
const categoryGradients: Record<string, string> = {
  Beach: "from-cyan-500/10 via-blue-400/8 to-teal-300/5",
  Hill: "from-emerald-500/10 via-green-400/8 to-lime-300/5",
  Heritage: "from-amber-500/10 via-orange-400/8 to-yellow-300/5",
  Temple: "from-rose-500/10 via-pink-400/8 to-fuchsia-300/5",
  Adventure: "from-violet-500/10 via-purple-400/8 to-indigo-300/5",
  Wildlife: "from-lime-500/10 via-emerald-400/8 to-green-300/5",
  Spiritual: "from-amber-400/10 via-yellow-300/8 to-orange-200/5",
  Desert: "from-orange-500/10 via-amber-400/8 to-yellow-300/5",
  Lake: "from-sky-500/10 via-cyan-400/8 to-blue-300/5",
  General: "from-primary/10 via-accent/8 to-secondary/5",
};

const sectionColors = [
  "from-rose-400/6 to-orange-300/4",
  "from-sky-400/6 to-indigo-300/4",
  "from-emerald-400/6 to-teal-300/4",
  "from-violet-400/6 to-fuchsia-300/4",
  "from-amber-400/6 to-yellow-300/4",
  "from-cyan-400/6 to-blue-300/4",
];

const DestinationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { data: dest, isLoading } = useDestination(id || "");
  const { data: subPlaces = [] } = useSubPlaces(id || "");
  const { position } = useGeolocation();
  const { data: weather } = useWeather(dest?.lat ?? 0, dest?.lon ?? 0);

  const distance = position && dest ? getDistanceKm(position.lat, position.lon, dest.lat, dest.lon) : null;
  const fallbackImage = `https://images.unsplash.com/photo-1524492412937-b28074a5d7da?w=1200&h=600&fit=crop`;
  const heroImages = dest?.photos && dest.photos.length > 0
    ? dest.photos
    : dest?.image && dest.image !== '/placeholder.svg'
      ? [dest.image]
      : [fallbackImage];

  const bgGradient = dest ? (categoryGradients[dest.category] || categoryGradients.General) : categoryGradients.General;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 rounded-full bg-primary/20 mx-auto mb-4" />
          <p className="text-muted-foreground font-body">Loading destination...</p>
        </div>
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-6xl mb-4">🏔️</p>
          <p className="text-xl font-display font-bold text-foreground mb-4">Destination not found</p>
          <button onClick={() => navigate("/")} className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-body font-bold">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen bg-gradient-to-b ${bgGradient}`}>
      <NavBar />
      {/* Floating decorative elements - butterflies, balloons, flowers per category */}
      <FloatingDecorations category={dest.category} />

      {/* Floating color orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-1/4 left-10 w-96 h-96 rounded-full bg-primary/4 blur-3xl animate-float-orb" />
        <div className="absolute top-1/2 right-10 w-72 h-72 rounded-full bg-accent/4 blur-3xl animate-float-orb" style={{ animationDelay: "4s" }} />
        <div className="absolute bottom-1/4 left-1/3 w-80 h-80 rounded-full bg-secondary/4 blur-3xl animate-float-orb" style={{ animationDelay: "8s" }} />
      </div>

      {/* Hero Image */}
      <div className="relative h-[55vh] md:h-[65vh] overflow-hidden">
        <HeroCarousel images={heroImages} alt={dest.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-[2]" />

        <div className="absolute top-6 left-6 right-6 z-20 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-5 py-2.5 rounded-2xl glass-panel text-foreground font-body text-sm font-bold hover:bg-card transition-colors shadow-lg rainbow-border"
          >
            <ArrowLeft className="w-4 h-4" /> Back
          </button>

          <div className="flex gap-2">
            {weather && (
              <div className="flex items-center gap-3 glass-panel rounded-2xl px-5 py-3 shadow-lg">
                <span className="text-3xl">{weather.icon}</span>
                <div>
                  <p className="text-xl font-display font-bold text-foreground">{weather.temperature}°C</p>
                  <p className="text-xs font-body text-muted-foreground">{weather.description}</p>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="absolute bottom-8 left-6 right-6 z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-block px-3 py-1 rounded-xl bg-primary/90 text-primary-foreground text-xs font-body font-bold uppercase tracking-wider mb-3">
              {dest.category}
            </span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-card drop-shadow-lg mb-3">{dest.name}</h1>
            <div className="flex flex-wrap items-center gap-4 text-card/90 font-body text-sm">
              <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> {dest.state}</span>
              {distance !== null && (
                <span className="flex items-center gap-1.5"><Navigation className="w-4 h-4" /> {distance} km from you</span>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-10 max-w-4xl space-y-10">
        {/* Google Maps + Quick Actions */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex flex-wrap gap-3">
          <GoogleMapsButton lat={dest.lat} lon={dest.lon} name={dest.name} variant="directions" />
          <GoogleMapsButton lat={dest.lat} lon={dest.lon} name={dest.name} variant="view" className="bg-secondary text-secondary-foreground" />
        </motion.div>

        <ConnectivityWarning hasInternet={dest.has_internet ?? true} connectivityNote={dest.connectivity_note || ""} />

        {/* Ticket & Timings */}
        {(dest.indian_fee || dest.foreigner_fee || dest.opening_time || dest.closing_time) && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 rounded-3xl glass-panel border border-border"
          >
            <div className="text-center p-3 rounded-2xl bg-primary/5">
              <p className="text-xs font-body text-muted-foreground">Indian Entry</p>
              <p className="text-lg font-display font-bold text-foreground">{dest.indian_fee || "Free"}</p>
            </div>
            <div className="text-center p-3 rounded-2xl bg-accent/5">
              <p className="text-xs font-body text-muted-foreground">Foreigner Entry</p>
              <p className="text-lg font-display font-bold text-foreground">{dest.foreigner_fee || "Free"}</p>
            </div>
            <div className="text-center p-3 rounded-2xl bg-secondary/5">
              <p className="text-xs font-body text-muted-foreground">Opens</p>
              <p className="text-lg font-display font-bold text-foreground">{dest.opening_time || "—"}</p>
            </div>
            <div className="text-center p-3 rounded-2xl bg-muted">
              <p className="text-xs font-body text-muted-foreground">Closes</p>
              <p className="text-lg font-display font-bold text-foreground">{dest.closing_time || "—"}</p>
            </div>
          </motion.div>
        )}

        {/* Currency Converter for foreign tourists */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <CurrencyConverter defaultInr={dest.budget === "Luxury" ? 60000 : dest.budget === "Mid-Range" ? 25000 : 10000} />
        </motion.div>

        {/* Quick Badges */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
          className={`flex flex-wrap gap-2 p-4 rounded-2xl bg-gradient-to-r ${sectionColors[0]}`}
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-body font-bold bg-primary/10 text-primary">
            ☀️ {dest.weather_category}
          </span>
          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-body font-bold bg-secondary/10 text-secondary">
            <IndianRupee className="w-3.5 h-3.5" /> {dest.budget}
          </span>
          {(dest.interests || []).map((i) => (
            <span key={i} className="inline-flex px-4 py-2 rounded-2xl text-sm font-body font-bold bg-accent/10 text-accent">{i}</span>
          ))}
          {distance !== null && (
            <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-sm font-body font-bold bg-muted text-muted-foreground">
              <Navigation className="w-3.5 h-3.5" /> {distance} km away
            </span>
          )}
        </motion.div>

        {/* Weather Grid */}
        {weather && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
            className={`grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-3xl bg-gradient-to-r ${sectionColors[1]}`}
          >
            <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/10 text-center">
              <span className="text-4xl">{weather.icon}</span>
              <p className="text-2xl font-display font-bold text-foreground mt-2">{weather.temperature}°C</p>
              <p className="text-xs font-body text-muted-foreground">{weather.description}</p>
            </div>
            <div className="p-5 rounded-2xl glass-panel border border-border text-center">
              <Droplets className="w-7 h-7 text-primary mx-auto" />
              <p className="text-xl font-display font-bold text-foreground mt-2">{weather.humidity}%</p>
              <p className="text-xs font-body text-muted-foreground">Humidity</p>
            </div>
            <div className="p-5 rounded-2xl glass-panel border border-border text-center">
              <Wind className="w-7 h-7 text-primary mx-auto" />
              <p className="text-xl font-display font-bold text-foreground mt-2">{weather.windSpeed}</p>
              <p className="text-xs font-body text-muted-foreground">Wind km/h</p>
            </div>
            <div className="p-5 rounded-2xl glass-panel border border-border text-center">
              <Thermometer className="w-7 h-7 text-primary mx-auto" />
              <p className="text-xl font-display font-bold text-foreground mt-2">{dest.weather_category}</p>
              <p className="text-xs font-body text-muted-foreground">Climate Zone</p>
            </div>
          </motion.div>
        )}

        {/* Description */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <p className="text-lg font-body text-foreground leading-relaxed">{dest.description}</p>
        </motion.div>

        {/* Travel Family Banner */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.21 }}>
          <TravelBanner category={dest.category} />
        </motion.div>

        {/* Luggage Suggestion */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22 }}>
          <LuggageSuggestion weatherCategory={dest.weather_category} budget={dest.budget} tips={dest.luggage_tips || []} />
        </motion.div>

        {/* Sub-Places */}
        {subPlaces.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}
            className={`p-6 rounded-3xl bg-gradient-to-r ${sectionColors[2]}`}
          >
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground mb-5">
              <Map className="w-6 h-6 text-primary" /> Places to Visit in {dest.name}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {subPlaces.map((sp) => (
                <SubPlaceCard key={sp.id} place={sp} />
              ))}
            </div>
          </motion.div>
        )}

        {/* Attractions */}
        {dest.attractions && dest.attractions.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className={`p-6 rounded-3xl bg-gradient-to-r ${sectionColors[3]}`}
          >
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground mb-5">
              <Landmark className="w-6 h-6 text-primary" /> Famous Attractions
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dest.attractions.map((a, i) => (
                <div key={a} className="flex items-center gap-3 p-4 rounded-2xl glass-panel border border-border hover:border-primary/30 transition-colors">
                  <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary/10 text-primary font-display font-bold text-sm">{i + 1}</span>
                  <span className="font-body text-foreground">{a}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Cuisine */}
        {dest.cuisine && dest.cuisine.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className={`p-6 rounded-3xl bg-gradient-to-r ${sectionColors[4]}`}
          >
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground mb-5">
              <UtensilsCrossed className="w-6 h-6 text-accent" /> Local Cuisine
            </h2>
            <div className="flex flex-wrap gap-2">
              {dest.cuisine.map((c) => (
                <span key={c} className="px-4 py-2.5 rounded-2xl bg-accent/10 text-accent font-body font-bold text-sm">{c}</span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Shopping */}
        {dest.shopping && dest.shopping.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className={`p-6 rounded-3xl bg-gradient-to-r ${sectionColors[5]}`}
          >
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground mb-5">
              <ShoppingBag className="w-6 h-6 text-secondary" /> Best Shopping Spots
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {dest.shopping.map((s) => (
                <div key={s} className="flex items-center gap-3 p-4 rounded-2xl glass-panel border border-secondary/10">
                  <ShoppingBag className="w-5 h-5 text-secondary flex-shrink-0" />
                  <span className="font-body text-foreground">{s}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Best Time & Budget */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <div className="flex items-start gap-4 p-6 rounded-2xl glass-panel border border-secondary/10">
            <Calendar className="w-6 h-6 text-secondary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-body font-bold text-foreground text-lg">Best Time to Visit</h3>
              <p className="text-sm font-body text-muted-foreground mt-1">{dest.best_time}</p>
            </div>
          </div>
          <div className="flex items-start gap-4 p-6 rounded-2xl glass-panel border border-primary/10">
            <IndianRupee className="w-6 h-6 text-primary mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="font-body font-bold text-foreground text-lg">Budget Range</h3>
              <p className="text-sm font-body text-muted-foreground mt-1">{dest.budget} — {dest.budget === "Budget" ? "₹5,000–₹15,000" : dest.budget === "Mid-Range" ? "₹15,000–₹40,000" : "₹40,000+"} (approx. 3–4 days)</p>
            </div>
          </div>
        </motion.div>

        {/* Tips */}
        {dest.tips && dest.tips.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground mb-5">
              <Lightbulb className="w-6 h-6 text-primary" /> Travel Tips
            </h2>
            <div className="space-y-3">
              {dest.tips.map((t, i) => (
                <div key={i} className="flex items-start gap-3 p-4 rounded-2xl glass-panel">
                  <span className="flex items-center justify-center w-7 h-7 rounded-xl bg-primary/10 text-primary font-body font-bold text-xs flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-sm font-body text-muted-foreground">{t}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      <footer className="border-t border-border py-10 mt-8 glass-panel">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-body text-muted-foreground">
            TourMate India — Smart Tourism Assistant · Live weather powered by Open-Meteo
          </p>
        </div>
      </footer>
    </div>
  );
};

export default DestinationDetail;