import { motion } from "framer-motion";
import { MapPin, CloudSun } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 md:py-32">
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="container relative z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 mb-6">
            <CloudSun className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium font-body text-primary">Live Weather · Smart Travel</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display text-foreground leading-tight mb-6">
            Discover India,{" "}
            <span className="text-primary">Weather</span>Wise
          </h1>

          <p className="text-lg md:text-xl font-body text-muted-foreground max-w-2xl mx-auto mb-8">
            Explore destinations from small towns to major cities — filtered by live weather, budget, and your travel interests.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="flex items-center justify-center gap-6 text-sm text-muted-foreground font-body"
          >
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-accent" />
              <span>16+ Destinations</span>
            </div>
            <div className="w-1 h-1 rounded-full bg-border" />
            <span>A to Z Coverage</span>
            <div className="w-1 h-1 rounded-full bg-border" />
            <span>Real-Time Weather</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
