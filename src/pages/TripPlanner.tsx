import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Calculator, TrendingUp, Hotel, Bus, UtensilsCrossed, Camera, Package, Sparkles } from "lucide-react";
import NavBar from "@/components/NavBar";
import DestinationCard from "@/components/DestinationCard";
import { useNavigate } from "react-router-dom";
import { useDestinations, type WeatherCategory, type Interest, type BudgetRange } from "@/hooks/useDestinations";

const REGIONS = ["All Regions", "North", "South", "East", "West", "Northeast", "Central"];

const MONTHS = [
  { name: "January", emoji: "❄️", weather: "Cold" as WeatherCategory },
  { name: "February", emoji: "🌸", weather: "Cold" as WeatherCategory },
  { name: "March", emoji: "🌷", weather: "Moderate" as WeatherCategory },
  { name: "April", emoji: "☀️", weather: "Hot" as WeatherCategory },
  { name: "May", emoji: "🔥", weather: "Hot" as WeatherCategory },
  { name: "June", emoji: "🌧️", weather: "Hot" as WeatherCategory },
  { name: "July", emoji: "⛈️", weather: "Coastal" as WeatherCategory },
  { name: "August", emoji: "🌦️", weather: "Coastal" as WeatherCategory },
  { name: "September", emoji: "🍂", weather: "Moderate" as WeatherCategory },
  { name: "October", emoji: "🎃", weather: "Moderate" as WeatherCategory },
  { name: "November", emoji: "🍁", weather: "Cold" as WeatherCategory },
  { name: "December", emoji: "🎄", weather: "Cold" as WeatherCategory },
];

const SPLIT = [
  { key: "Accommodation", pct: 0.35, icon: Hotel, color: "bg-blue-500" },
  { key: "Transport", pct: 0.25, icon: Bus, color: "bg-orange-500" },
  { key: "Food & Dining", pct: 0.20, icon: UtensilsCrossed, color: "bg-emerald-500" },
  { key: "Activities & Entry", pct: 0.15, icon: Camera, color: "bg-violet-500" },
  { key: "Miscellaneous", pct: 0.05, icon: Package, color: "bg-slate-500" },
];

const TripPlanner = () => {
  const navigate = useNavigate();
  const [budget, setBudget] = useState(20000);
  const [travelers, setTravelers] = useState(2);
  const [days, setDays] = useState(5);
  const [region, setRegion] = useState("All Regions");
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);

  const inferredBudgetTier: BudgetRange = budget < 30000 ? "Budget" : budget < 80000 ? "Mid-Range" : "Luxury";
  const monthData = selectedMonth ? MONTHS[selectedMonth - 1] : null;

  const { data: recommendations = [], isLoading } = useDestinations({
    month: selectedMonth,
    weather: monthData?.weather || null,
    interest: selectedInterest,
    budget: inferredBudgetTier,
  });

  const breakdown = useMemo(() => SPLIT.map((s) => ({ ...s, value: Math.round(budget * s.pct) })), [budget]);

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <div className="container mx-auto px-4 py-10 max-w-6xl space-y-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Budget Planner</h1>
          <p className="text-muted-foreground mt-1">Calculate your travel budget and discover destinations within your range.</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-card border border-border p-6 shadow-sm space-y-6">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <Calculator className="w-5 h-5 text-primary" /> Trip Details
            </h2>

            <div>
              <p className="font-semibold">Total Budget: <span className="text-primary">₹{budget.toLocaleString()}</span></p>
              <input
                type="range" min={5000} max={200000} step={1000}
                value={budget} onChange={(e) => setBudget(Number(e.target.value))}
                className="w-full mt-3 accent-primary"
              />
              <div className="flex justify-between text-xs text-muted-foreground mt-1">
                <span>₹5K</span><span>₹2L</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm font-semibold mb-2">Number of Travelers</p>
                <div className="flex items-center rounded-xl border border-border overflow-hidden">
                  <button onClick={() => setTravelers(Math.max(1, travelers - 1))} className="px-4 py-2.5 hover:bg-muted">−</button>
                  <span className="flex-1 text-center font-bold">{travelers}</span>
                  <button onClick={() => setTravelers(travelers + 1)} className="px-4 py-2.5 hover:bg-muted">+</button>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold mb-2">Number of Days</p>
                <div className="flex items-center rounded-xl border border-border overflow-hidden">
                  <button onClick={() => setDays(Math.max(1, days - 1))} className="px-4 py-2.5 hover:bg-muted">−</button>
                  <span className="flex-1 text-center font-bold">{days}</span>
                  <button onClick={() => setDays(days + 1)} className="px-4 py-2.5 hover:bg-muted">+</button>
                </div>
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold mb-2">Preferred Region</p>
              <select value={region} onChange={(e) => setRegion(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-border bg-card">
                {REGIONS.map((r) => <option key={r}>{r}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-orange-100 dark:bg-orange-950/30 p-4 text-center">
                <p className="text-2xl font-bold text-primary">₹{Math.round(budget / days).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Per Day</p>
              </div>
              <div className="rounded-xl bg-blue-100 dark:bg-blue-950/30 p-4 text-center">
                <p className="text-2xl font-bold text-blue-600">₹{Math.round(budget / travelers).toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Per Person</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-card border border-border p-6 shadow-sm space-y-4">
            <h2 className="flex items-center gap-2 text-xl font-bold">
              <TrendingUp className="w-5 h-5 text-accent" /> Budget Breakdown
            </h2>
            {breakdown.map(({ key, pct, value, icon: Icon, color }) => (
              <div key={key}>
                <div className="flex items-center gap-3 mb-1.5">
                  <div className={`w-9 h-9 rounded-lg ${color} flex items-center justify-center text-white`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="font-semibold flex-1">{key}</span>
                  <span className="font-bold">₹{value.toLocaleString()} ({Math.round(pct * 100)}%)</span>
                </div>
                <div className="h-2 rounded-full bg-muted ml-12 overflow-hidden">
                  <div className={`h-full ${color}`} style={{ width: `${pct * 100}%` }} />
                </div>
              </div>
            ))}
            <div className="rounded-xl bg-muted/40 p-4 mt-4">
              <p className="text-xs text-muted-foreground">Total Budget</p>
              <p className="text-3xl font-bold">₹{budget.toLocaleString()}</p>
              <p className="text-xs text-muted-foreground">for {travelers} traveler{travelers > 1 ? "s" : ""} over {days} days</p>
            </div>
          </div>
        </div>

        {/* Month-wise itinerary */}
        <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-xl font-bold mb-2">
            <Sparkles className="w-5 h-5 text-primary" /> Month-Wise Recommendations
          </h2>
          <p className="text-sm text-muted-foreground mb-5">Pick your travel month to get a tailored itinerary based on weather, budget, and interests.</p>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {MONTHS.map((m, i) => (
              <button
                key={m.name}
                onClick={() => setSelectedMonth(selectedMonth === i + 1 ? null : i + 1)}
                className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${
                  selectedMonth === i + 1
                    ? "bg-primary text-primary-foreground border-primary shadow-md"
                    : "bg-card text-foreground border-border hover:border-primary/40"
                }`}
              >
                <span className="text-2xl">{m.emoji}</span>
                <span className="font-bold text-xs">{m.name.slice(0, 3)}</span>
              </button>
            ))}
          </div>

          {selectedMonth && monthData && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 space-y-5">
              <div className="rounded-xl bg-gradient-to-r from-primary/10 to-accent/10 p-5">
                <p className="text-sm text-muted-foreground">Suggested itinerary for</p>
                <p className="text-2xl font-bold">{monthData.name} • {monthData.weather} climate • {inferredBudgetTier} • ~₹{Math.round(budget / days).toLocaleString()}/day</p>
                <p className="text-sm text-foreground/80 mt-2">
                  Day 1: Arrival & local exploration ・ Day 2-{days - 1}: Sightseeing matched to your interests ・ Day {days}: Souvenir shopping & departure.
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold mb-2">Refine by interest:</p>
                <div className="flex flex-wrap gap-2">
                  {(["Heritage", "Nature", "Adventure", "Food"] as Interest[]).map((i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedInterest(selectedInterest === i ? null : i)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                        selectedInterest === i ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/70 hover:bg-muted/70"
                      }`}
                    >
                      {i}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-3">{isLoading ? "Loading..." : `${recommendations.length} matching destinations`}</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {recommendations.slice(0, 6).map((d, i) => (
                    <DestinationCard key={d.id} destination={d} index={i} onClick={() => navigate(`/destination/${d.id}`)} />
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TripPlanner;
