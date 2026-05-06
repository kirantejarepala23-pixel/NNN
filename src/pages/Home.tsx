import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import DestinationCard from "@/components/DestinationCard";
import { useDestinations } from "@/hooks/useDestinations";

const Home = () => {
  const navigate = useNavigate();
  const { data: all = [] } = useDestinations({});

  // featured: one per top-rated category
  const featured = (() => {
    const seenCat = new Set<string>();
    const list: typeof all = [];
    for (const d of all) {
      if (!seenCat.has(d.category) && d.photos && d.photos.length >= 2) {
        seenCat.add(d.category);
        list.push(d);
      }
      if (list.length >= 8) break;
    }
    return list;
  })();

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <HeroSection />

      <section className="container mx-auto px-4 py-16">
        <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">Featured Destinations</h2>
            <p className="text-muted-foreground mt-1">A curated taste of India across categories</p>
          </div>
          <button
            onClick={() => navigate("/explore")}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90"
          >
            Explore All <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {featured.map((d, i) => (
            <DestinationCard key={d.id} destination={d} index={i} onClick={() => navigate(`/destination/${d.id}`)} />
          ))}
        </div>
      </section>

      <section className="bg-muted/40 border-y border-border py-16">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
          {[
            { t: "Smart Filters", d: "Filter by weather, budget, interests, and travel month for the perfect match.", e: "🎯" },
            { t: "Live Weather", d: "Real-time temperature and conditions for every destination.", e: "☀️" },
            { t: "Currency Converter", d: "Plan in your home currency — INR, USD, EUR, GBP and more.", e: "💱" },
          ].map((c, i) => (
            <motion.div
              key={c.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="rounded-2xl bg-card border border-border p-6 shadow-sm"
            >
              <div className="text-4xl mb-3">{c.e}</div>
              <h3 className="text-xl font-bold text-foreground">{c.t}</h3>
              <p className="text-muted-foreground mt-2">{c.d}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-border py-8 bg-card">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl font-bold text-foreground">TourMate India</h3>
          <p className="text-sm text-muted-foreground mt-1">
            Smart Tourism Assistant · 1500+ Destinations · 37 States · Live Weather
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
