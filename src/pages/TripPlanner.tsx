import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Calendar, Compass, Sparkles } from "lucide-react";
import DestinationCard from "@/components/DestinationCard";
import GroupBudgetPlanner from "@/components/GroupBudgetPlanner";
import { useDestinations, type WeatherCategory, type Interest, type BudgetRange } from "@/hooks/useDestinations";

const MONTHS = [
  { name: "January", short: "Jan", emoji: "❄️" },
  { name: "February", short: "Feb", emoji: "🌸" },
  { name: "March", short: "Mar", emoji: "🌷" },
  { name: "April", short: "Apr", emoji: "☀️" },
  { name: "May", short: "May", emoji: "🔥" },
  { name: "June", short: "Jun", emoji: "🌧️" },
  { name: "July", short: "Jul", emoji: "⛈️" },
  { name: "August", short: "Aug", emoji: "🌦️" },
  { name: "September", short: "Sep", emoji: "🍂" },
  { name: "October", short: "Oct", emoji: "🎃" },
  { name: "November", short: "Nov", emoji: "🍁" },
  { name: "December", short: "Dec", emoji: "🎄" },
];

const TripPlanner = () => {
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedWeather, setSelectedWeather] = useState<WeatherCategory | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<BudgetRange | null>(null);

  const { data: recommendations = [], isLoading } = useDestinations({
    month: selectedMonth,
    weather: selectedWeather,
    interest: selectedInterest,
    budget: selectedBudget,
  });

  const showResults = selectedMonth !== null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-br from-secondary via-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 py-8">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-primary-foreground/80 hover:text-primary-foreground font-body text-sm font-bold mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Explore
          </button>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center gap-3 mb-4">
              <Sparkles className="w-8 h-8" />
              <h1 className="text-4xl md:text-5xl font-display font-bold">Trip Planner</h1>
            </div>
            <p className="text-lg font-body text-primary-foreground/80 max-w-2xl">
              Tell us when you want to travel, your group size, and what you love — we'll recommend the perfect destinations across India.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-10 max-w-6xl space-y-10">
        {/* Group Budget Planner */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <GroupBudgetPlanner />
        </motion.div>

        {/* Month Selection */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground mb-6">
            <Calendar className="w-6 h-6 text-primary" />
            <span>When are you planning to travel?</span>
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {MONTHS.map((m, i) => (
              <button
                key={m.name}
                onClick={() => setSelectedMonth(i + 1)}
                className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all duration-300 ${
                  selectedMonth === i + 1
                    ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                    : "bg-card text-foreground border-border hover:border-primary/40 hover:shadow-md"
                }`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="font-body font-bold text-sm">{m.short}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Preferences */}
        {selectedMonth && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground">
              <Compass className="w-6 h-6 text-secondary" />
              <span>Refine your preferences</span>
              <span className="text-sm font-body text-muted-foreground font-normal ml-2">(optional)</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-card rounded-2xl border border-border p-5">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">Weather</h3>
                <div className="flex flex-wrap gap-2">
                  {(["Hot", "Cold", "Moderate", "Coastal"] as WeatherCategory[]).map(w => (
                    <button key={w} onClick={() => setSelectedWeather(selectedWeather === w ? null : w)}
                      className={`px-3 py-2 rounded-xl text-xs font-body font-bold transition-all ${selectedWeather === w ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                    >{w}</button>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-5">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">Interest</h3>
                <div className="flex flex-wrap gap-2">
                  {(["Food", "Heritage", "Nature", "Adventure"] as Interest[]).map(i => (
                    <button key={i} onClick={() => setSelectedInterest(selectedInterest === i ? null : i)}
                      className={`px-3 py-2 rounded-xl text-xs font-body font-bold transition-all ${selectedInterest === i ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                    >{i}</button>
                  ))}
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border p-5">
                <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">Budget</h3>
                <div className="flex flex-wrap gap-2">
                  {(["Budget", "Mid-Range", "Luxury"] as BudgetRange[]).map(b => (
                    <button key={b} onClick={() => setSelectedBudget(selectedBudget === b ? null : b)}
                      className={`px-3 py-2 rounded-xl text-xs font-body font-bold transition-all ${selectedBudget === b ? "bg-secondary text-secondary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"}`}
                    >{b}</button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Results */}
        {showResults && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl font-display font-bold text-foreground">
                  {isLoading ? "Finding perfect places..." : `${recommendations.length} Recommended Destination${recommendations.length !== 1 ? "s" : ""}`}
                </h2>
                <p className="text-sm font-body text-muted-foreground mt-1">
                  Best places to visit in {MONTHS[(selectedMonth || 1) - 1].name}
                  {selectedWeather && ` · ${selectedWeather} weather`}
                  {selectedInterest && ` · ${selectedInterest}`}
                  {selectedBudget && ` · ${selectedBudget}`}
                </p>
              </div>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-3xl border border-border bg-card overflow-hidden animate-pulse">
                    <div className="h-52 bg-muted" />
                    <div className="p-5 space-y-3">
                      <div className="h-4 bg-muted rounded w-3/4" />
                      <div className="h-3 bg-muted rounded" />
                    </div>
                  </div>
                ))}
              </div>
            ) : recommendations.length === 0 ? (
              <div className="text-center py-20 bg-card rounded-3xl border border-border">
                <p className="text-6xl mb-4">🗺️</p>
                <p className="text-xl font-display font-bold text-foreground mb-2">No matches found</p>
                <p className="text-sm font-body text-muted-foreground">Try different preferences or pick another month</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendations.map((dest, i) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    index={i}
                    onClick={() => navigate(`/destination/${dest.id}`)}
                  />
                ))}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default TripPlanner;
