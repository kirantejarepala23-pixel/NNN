import { useState, useMemo } from "react";
import HeroSection from "@/components/HeroSection";
import FilterBar from "@/components/FilterBar";
import DestinationCard from "@/components/DestinationCard";
import DestinationModal from "@/components/DestinationModal";
import { destinations, type WeatherCategory, type Interest, type BudgetRange, type Destination } from "@/data/destinations";

const Index = () => {
  const [selectedWeather, setSelectedWeather] = useState<WeatherCategory | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<BudgetRange | null>(null);
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const [selectedDest, setSelectedDest] = useState<Destination | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    return destinations
      .filter((d) => {
        if (selectedWeather && d.weatherCategory !== selectedWeather) return false;
        if (selectedBudget && d.budget !== selectedBudget) return false;
        if (selectedInterest && !d.interests.includes(selectedInterest)) return false;
        if (searchQuery && !d.name.toLowerCase().includes(searchQuery.toLowerCase()) && !d.state.toLowerCase().includes(searchQuery.toLowerCase())) return false;
        return true;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [selectedWeather, selectedBudget, selectedInterest, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      <HeroSection />

      <FilterBar
        selectedWeather={selectedWeather}
        setSelectedWeather={setSelectedWeather}
        selectedBudget={selectedBudget}
        setSelectedBudget={setSelectedBudget}
        selectedInterest={selectedInterest}
        setSelectedInterest={setSelectedInterest}
      />

      {/* Search + Results */}
      <section className="container mx-auto px-4 pb-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-display font-bold text-foreground">
              {filtered.length} Destination{filtered.length !== 1 ? "s" : ""}
            </h2>
            <p className="text-sm font-body text-muted-foreground">Sorted A–Z with live weather</p>
          </div>
          <input
            type="text"
            placeholder="Search destinations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="px-4 py-2 rounded-xl border border-border bg-card text-foreground text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 w-48 md:w-64"
          />
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-lg font-body text-muted-foreground">No destinations match your filters.</p>
            <button
              onClick={() => {
                setSelectedWeather(null);
                setSelectedBudget(null);
                setSelectedInterest(null);
                setSearchQuery("");
              }}
              className="mt-4 px-6 py-2 rounded-full bg-primary text-primary-foreground font-body font-medium text-sm hover:opacity-90 transition-opacity"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((dest, i) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                index={i}
                onClick={() => setSelectedDest(dest)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-sm font-body text-muted-foreground">
            WeatherWise India — Smart Tourism Assistant · Live weather powered by Open-Meteo
          </p>
        </div>
      </footer>

      <DestinationModal
        destination={selectedDest}
        open={!!selectedDest}
        onClose={() => setSelectedDest(null)}
      />
    </div>
  );
};

export default Index;
