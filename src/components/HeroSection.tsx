import { motion } from "framer-motion";
import { MapPin, CloudSun, Brain, Wallet, Globe, Utensils } from "lucide-react";

const features = [
  {
    icon: <CloudSun className="w-6 h-6" />,
    title: "Weather-First Decisions",
    desc: "Unlike booking apps that show weather separately, we use real-time weather as a core decision parameter.",
  },
  {
    icon: <Wallet className="w-6 h-6" />,
    title: "Budget-Smart Filtering",
    desc: "No package pushing — filter by your actual budget range and find matching destinations instantly.",
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "A–Z Coverage, Small Towns Too",
    desc: "Equal focus on lesser-known gems like Gokarna, Pushkar, Wayanad alongside major cities.",
  },
  {
    icon: <Utensils className="w-6 h-6" />,
    title: "Local Food & Culture",
    desc: "Deep cuisine insights, cultural tips, and best-time-to-visit data — not just hotel listings.",
  },
];

const HeroSection = () => {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 md:py-28">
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
              <Brain className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium font-body text-primary">Smart Travel Decision Support — Not a Booking App</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold font-display text-foreground leading-tight mb-6">
              <span className="text-primary">Weather</span>Wise India
            </h1>

            <p className="text-lg md:text-xl font-body text-muted-foreground max-w-2xl mx-auto mb-8">
              An intelligent travel decision-support system that integrates real-time weather, budget filtering, and cultural insights — covering 40+ destinations from small towns to metros.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex items-center justify-center gap-6 text-sm text-muted-foreground font-body flex-wrap"
            >
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-accent" />
                <span>40+ Destinations</span>
              </div>
              <div className="w-1 h-1 rounded-full bg-border" />
              <span>A–Z Coverage</span>
              <div className="w-1 h-1 rounded-full bg-border" />
              <span>Live Weather API</span>
              <div className="w-1 h-1 rounded-full bg-border" />
              <span>No Booking — Pure Intelligence</span>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* USP Section */}
      <section className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mb-8"
        >
          <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
            What Makes This Different?
          </h2>
          <p className="font-body text-muted-foreground max-w-xl mx-auto">
            Unlike MakeMyTrip or Booking.com, we're not selling tickets. We help you <strong className="text-foreground">decide where to go</strong> based on real data.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
              className="p-5 rounded-xl border border-border bg-card text-center space-y-3"
              style={{ boxShadow: "var(--shadow-card)" }}
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mx-auto">
                {f.icon}
              </div>
              <h3 className="font-display font-semibold text-foreground text-sm">{f.title}</h3>
              <p className="text-xs font-body text-muted-foreground leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </>
  );
};

export default HeroSection;
