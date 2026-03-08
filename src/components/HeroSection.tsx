import { motion } from "framer-motion";
import { MapPin, Compass, Sparkles, Calendar } from "lucide-react";
import { useNavigate } from "react-router-dom";
import travelFamilyBg from "@/assets/travel-family-bg.png";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative overflow-hidden min-h-[70vh] flex items-center justify-center">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-accent to-secondary" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIxIiBmaWxsPSJ3aGl0ZSIgb3BhY2l0eT0iMC4zIi8+PC9zdmc+')] bg-repeat" />
      </div>
      <div className="absolute top-20 -left-20 w-80 h-80 rounded-full bg-primary-foreground/10 blur-3xl animate-pulse" />
      <div className="absolute bottom-10 -right-20 w-96 h-96 rounded-full bg-primary-foreground/10 blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />

      {/* Family with rainbow behind TourMate title */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80vw] max-w-3xl opacity-[0.2] pointer-events-none z-[1]" aria-hidden="true">
        <img src={travelFamilyBg} alt="" className="w-full h-auto" />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-16 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full bg-primary-foreground/20 backdrop-blur-sm px-5 py-2.5 mb-8 border border-primary-foreground/20"
          >
            <Sparkles className="w-4 h-4 text-primary-foreground" />
            <span className="text-sm font-semibold font-body text-primary-foreground tracking-wide uppercase">Smart Travel Intelligence</span>
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-display text-primary-foreground leading-[0.9] mb-6 tracking-tight">
            Tour<span className="italic">Mate</span>
            <br />
            <span className="text-primary-foreground/70 text-3xl md:text-5xl lg:text-6xl">India</span>
          </h1>

          <p className="text-lg md:text-xl font-body text-primary-foreground/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            Your intelligent travel companion covering <strong className="text-primary-foreground">1500+ destinations</strong> across all states — 
            with live weather, month-wise planning, budget filtering, and local insights.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={() => document.getElementById("destinations")?.scrollIntoView({ behavior: "smooth" })}
              className="px-8 py-4 rounded-2xl bg-primary-foreground text-primary font-body font-bold text-lg hover:scale-105 transition-transform shadow-2xl"
            >
              Explore Destinations
            </button>
            <button
              onClick={() => navigate("/plan")}
              className="px-8 py-4 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border-2 border-primary-foreground/30 text-primary-foreground font-body font-bold text-lg hover:bg-primary-foreground/20 transition-all flex items-center gap-2"
            >
              <Calendar className="w-5 h-5" /> Plan My Trip
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex items-center justify-center gap-8 mt-12 text-primary-foreground/60 text-sm font-body"
          >
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>1500+ Places</span>
            </div>
            <div className="flex items-center gap-2">
              <Compass className="w-4 h-4" />
              <span>All 28 States + 8 UTs</span>
            </div>
            <div className="flex items-center gap-2">
              <span>🌤️</span>
              <span>Live Weather</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
