import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import travelFamilyBg from "@/assets/travel-family-bg.png";
import { motion, AnimatePresence } from "framer-motion";
import HeroSection from "@/components/HeroSection";
import FilterBar from "@/components/FilterBar";
import DestinationCard from "@/components/DestinationCard";
import { useDestinations, type WeatherCategory, type Interest, type BudgetRange } from "@/hooks/useDestinations";

const Index = () => {
  const navigate = useNavigate();
  const [selectedWeather, setSelectedWeather] = useState<WeatherCategory | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<BudgetRange | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(true);

  const { data: destinations = [], isLoading } = useDestinations({
    weather: selectedWeather,
    budget: selectedBudget,
    interest: selectedInterest,
    month: selectedMonth,
    search: searchQuery || undefined,
  });

  const hasActiveFilters = selectedWeather || selectedBudget || selectedInterest || selectedMonth || searchQuery;

  // Pick gradient based on active filter
  const sectionGradient = selectedWeather === "Hot" ? "bg-mesh-sunset"
    : selectedWeather === "Cold" ? "bg-mesh-cool"
    : selectedWeather === "Coastal" ? "bg-mesh-ocean"
    : selectedInterest === "Nature" ? "bg-mesh-nature"
    : selectedInterest === "Heritage" ? "bg-mesh-royal"
    : selectedInterest === "Food" ? "bg-mesh-festival"
    : selectedInterest === "Adventure" ? "bg-mesh-vibrant"
    : selectedBudget === "Luxury" ? "bg-mesh-royal"
    : "bg-mesh-warm";

  return (
    <div className="min-h-screen bg-background relative">
      {/* Travel family background illustration */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-5xl opacity-[0.25] pointer-events-none z-0" aria-hidden="true">
        <img src={travelFamilyBg} alt="" className="w-full h-auto drop-shadow-lg" />
      </div>
      <HeroSection />

      {/* Colorful floating orbs behind content */}
      <div className="relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 rounded-full bg-primary/5 blur-3xl animate-float-orb" />
          <div className="absolute top-60 right-20 w-96 h-96 rounded-full bg-accent/5 blur-3xl animate-float-orb" style={{ animationDelay: "3s" }} />
          <div className="absolute bottom-40 left-1/3 w-80 h-80 rounded-full bg-secondary/5 blur-3xl animate-float-orb" style={{ animationDelay: "6s" }} />
        </div>

        {/* Filter Toggle & Search */}
        <div id="destinations" className="container mx-auto px-4 pt-8">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-body font-bold text-sm transition-all border ${
                showFilters ? "bg-primary text-primary-foreground border-primary rainbow-border" : "bg-card text-foreground border-border hover:border-primary/40"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>

            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search destinations, states..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-10 py-3 rounded-2xl border border-border bg-card text-foreground text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2">
                  <X className="w-4 h-4 text-muted-foreground hover:text-foreground" />
                </button>
              )}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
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
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results with dynamic gradient background */}
        <section className={`container mx-auto px-4 pb-16 transition-all duration-700 ${sectionGradient} rounded-3xl mx-4`}>
          <div className="flex items-center justify-between mb-8 pt-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground">
                {isLoading ? "Loading..." : `${destinations.length} Destination${destinations.length !== 1 ? "s" : ""}`}
              </h2>
              <p className="text-sm font-body text-muted-foreground mt-1">
                {selectedMonth ? `Best places to visit in ${["January","February","March","April","May","June","July","August","September","October","November","December"][selectedMonth - 1]}` : "Sorted A–Z with live weather"}
              </p>
            </div>
            {hasActiveFilters && (
              <button
                onClick={() => {
                  setSelectedWeather(null);
                  setSelectedBudget(null);
                  setSelectedInterest(null);
                  setSelectedMonth(null);
                  setSearchQuery("");
                }}
                className="px-5 py-2.5 rounded-2xl bg-destructive/10 text-destructive font-body font-bold text-sm hover:bg-destructive/20 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="rounded-3xl border border-border bg-card overflow-hidden animate-pulse">
                  <div className="h-52 bg-muted" />
                  <div className="p-5 space-y-3">
                    <div className="h-4 bg-muted rounded w-3/4" />
                    <div className="h-3 bg-muted rounded w-full" />
                    <div className="flex gap-2">
                      <div className="h-6 w-16 bg-muted rounded-xl" />
                      <div className="h-6 w-16 bg-muted rounded-xl" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : destinations.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-6xl mb-4">🏔️</p>
              <p className="text-xl font-display font-bold text-foreground mb-2">No destinations found</p>
              <p className="text-sm font-body text-muted-foreground mb-6">Try adjusting your filters or search query</p>
              <button
                onClick={() => {
                  setSelectedWeather(null);
                  setSelectedBudget(null);
                  setSelectedInterest(null);
                  setSelectedMonth(null);
                  setSearchQuery("");
                }}
                className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-body font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {destinations.map((dest, i) => (
                <DestinationCard
                  key={dest.id}
                  destination={dest}
                  index={i}
                  onClick={() => navigate(`/destination/${dest.id}`)}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-border py-10 bg-mesh-festival">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-2xl font-display font-bold text-foreground mb-2">TourMate India</h3>
          <p className="text-sm font-body text-muted-foreground">
            Smart Tourism Assistant · 1500+ Destinations · Live Weather · Month-Wise Planning
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;