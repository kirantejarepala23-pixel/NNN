import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import NavBar from "@/components/NavBar";
import FilterBar from "@/components/FilterBar";
import DestinationCard from "@/components/DestinationCard";
import { useDestinations, type WeatherCategory, type Interest, type BudgetRange } from "@/hooks/useDestinations";

const CATEGORIES = ["All", "Adventure", "Backwaters", "Beach", "Desert", "Heritage", "Hill", "Spiritual", "Wildlife"];

const Explore = () => {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const initialQuery = params.get("q") || "";

  const [selectedWeather, setSelectedWeather] = useState<WeatherCategory | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<BudgetRange | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [selectedState, setSelectedState] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [showFilters, setShowFilters] = useState(false);
  const [activeCat, setActiveCat] = useState("All");
  const PAGE_SIZE = 48;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  useEffect(() => { setSearchQuery(initialQuery); }, [initialQuery]);
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
  }, [selectedWeather, selectedBudget, selectedInterest, selectedMonth, selectedState, searchQuery, activeCat]);

  const { data: destinations = [], isLoading } = useDestinations({
    weather: selectedWeather,
    budget: selectedBudget,
    interest: selectedInterest,
    month: selectedMonth,
    search: searchQuery || undefined,
    state: selectedState,
  });

  const filtered = activeCat === "All"
    ? destinations
    : destinations.filter((d) => {
        const c = d.category.toLowerCase();
        const a = activeCat.toLowerCase();
        if (a === "hill") return c.includes("hill");
        if (a === "backwaters") return c.includes("lake") || c.includes("backwater");
        return c.includes(a);
      });

  const hasActiveFilters = selectedWeather || selectedBudget || selectedInterest || selectedMonth || searchQuery || selectedState || activeCat !== "All";

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <div className="container mx-auto px-4 py-10">
        <div className="flex items-end justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground">Explore Destinations</h1>
            <p className="text-muted-foreground mt-1">
              {isLoading ? "Loading…" : `${filtered.length} destinations found`}
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-4 mb-6 space-y-4 shadow-sm">
          <div className="flex gap-2 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search destinations, cities..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-xl border border-border bg-muted/40 text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl font-semibold text-sm transition-all border ${
                showFilters ? "bg-primary text-primary-foreground border-primary" : "bg-card text-foreground border-border hover:border-primary/40"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c}
                onClick={() => setActiveCat(c)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition-all ${
                  activeCat === c
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-foreground/70 hover:bg-muted/70"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-6"
            >
              <FilterBar
                selectedWeather={selectedWeather}
                setSelectedWeather={setSelectedWeather}
                selectedBudget={selectedBudget}
                setSelectedBudget={setSelectedBudget}
                selectedInterest={selectedInterest}
                setSelectedInterest={setSelectedInterest}
                selectedMonth={selectedMonth}
                setSelectedMonth={setSelectedMonth}
                selectedState={selectedState}
                setSelectedState={setSelectedState}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {hasActiveFilters && (
          <div className="flex justify-end mb-4">
            <button
              onClick={() => {
                setSelectedWeather(null); setSelectedBudget(null); setSelectedInterest(null);
                setSelectedMonth(null); setSelectedState(null); setSearchQuery(""); setActiveCat("All");
              }}
              className="px-4 py-2 rounded-xl bg-destructive/10 text-destructive font-semibold text-sm hover:bg-destructive/20"
            >
              Clear All
            </button>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card overflow-hidden">
                <div className="h-56 img-skeleton" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-muted rounded w-3/4" />
                  <div className="h-3 bg-muted rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-6xl mb-4">🏔️</p>
            <p className="text-xl font-bold text-foreground mb-2">No destinations found</p>
            <p className="text-sm text-muted-foreground">Try adjusting your filters</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filtered.slice(0, visibleCount).map((dest, i) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  index={i}
                  onClick={() => navigate(`/destination/${dest.id}`)}
                />
              ))}
            </div>
            {visibleCount < filtered.length && (
              <div className="flex flex-col items-center gap-3 mt-10">
                <p className="text-sm text-muted-foreground">
                  Showing <span className="font-bold text-foreground">{visibleCount}</span> of{" "}
                  <span className="font-bold text-foreground">{filtered.length}</span> destinations
                </p>
                <button
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="px-8 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 shadow-lg"
                >
                  Load more
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Explore;
