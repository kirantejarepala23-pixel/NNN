import { motion } from "framer-motion";
import { MapPin, Search, Star, Compass } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

const HeroSection = () => {
  const navigate = useNavigate();
  const [q, setQ] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/explore${q ? `?q=${encodeURIComponent(q)}` : ""}`);
  };

  return (
    <section className="relative overflow-hidden min-h-[88vh] flex items-center justify-center">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1920&h=1080&fit=crop"
          alt="Taj Mahal"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/55 via-foreground/45 to-foreground/65" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-16 text-center text-primary-foreground">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="inline-flex items-center gap-2 rounded-full bg-foreground/40 backdrop-blur-md px-5 py-2 mb-8 border border-primary-foreground/20">
            <Compass className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold tracking-wide">Smart Travel Guidance System</span>
          </div>

          <div className="relative inline-block">
            <div className="absolute -left-32 top-8 hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/40 backdrop-blur-md border border-primary-foreground/20">
              <Star className="w-4 h-4 text-accent fill-accent" />
              <span className="text-xs font-semibold">Top Rated Experiences</span>
            </div>
            <div className="absolute -right-44 top-32 hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-foreground/40 backdrop-blur-md border border-primary-foreground/20">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-xs font-semibold">1500+ Destinations</span>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6 tracking-tight">
              Discover
              <br />
              <span className="text-primary">Incredible India</span>
            </h1>
          </div>

          <p className="text-lg md:text-xl text-primary-foreground/85 max-w-2xl mx-auto mb-10 leading-relaxed">
            Plan your perfect trip with personalized recommendations based on budget, weather, and interests across
            1500+ destinations.
          </p>

          <form
            onSubmit={submit}
            className="max-w-2xl mx-auto bg-card rounded-2xl shadow-2xl flex items-center gap-2 p-2"
          >
            <div className="flex items-center gap-2 flex-1 px-4">
              <Search className="w-5 h-5 text-muted-foreground flex-shrink-0" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search destinations, states, categories..."
                className="flex-1 bg-transparent outline-none py-3 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-opacity"
            >
              Explore
            </button>
          </form>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-10 max-w-3xl mx-auto">
            {[
              { v: "37+", l: "States Covered" },
              { v: "1500+", l: "Destinations" },
              { v: "8", l: "Categories" },
              { v: "4.7", l: "Avg. Rating" },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-foreground/40 backdrop-blur-md border border-primary-foreground/15 px-5 py-4">
                <p className="text-2xl md:text-3xl font-bold text-primary-foreground">{s.v}</p>
                <p className="text-xs md:text-sm text-primary-foreground/75">{s.l}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
