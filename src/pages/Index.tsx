import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Search } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import DestinationCard from "@/components/DestinationCard";
import { useDestinations, type Interest } from "@/hooks/useDestinations";

const Index = () => {
  const navigate = useNavigate();
  const [selectedInterest, setSelectedInterest] = useState<Interest | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [displayCount, setDisplayCount] = useState(24);

  const { data: destinations = [], isLoading } = useDestinations({
    interest: selectedInterest,
    search: searchQuery || undefined,
  });

  const displayedDestinations = useMemo(() => {
    return destinations.slice(0, displayCount);
  }, [destinations, displayCount]);

  const handleClearFilters = () => {
    setSelectedInterest(null);
    setSearchQuery("");
    setDisplayCount(24);
  };

  return (
    <div className="min-h-screen bg-background relative">
      <HeroSection />

        {/* Explore Destinations Header & Filters */}
        <div id="destinations" className="container mx-auto px-4 pt-16 pb-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6">
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-1">Explore Destinations</h2>
              <p className="text-sm font-body text-muted-foreground">{destinations.length} destinations found</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-2 text-sm font-body text-muted-foreground">
              <span>Currency:</span>
              <div className="bg-white border border-border rounded-lg shadow-sm w-24">
                {/* We can import and use CurrencySelector here or assume it's in the global header for now.
                    The reference image has it right here as well. Let's let the GlobalHeader handle it, or we can just render the CurrencySelector here as well. */}
                <select className="w-full bg-transparent p-2 outline-none font-bold text-foreground">
                  <option>INR</option>
                  <option>USD</option>
                  <option>EUR</option>
                  <option>GBP</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-4 shadow-sm border border-border mb-10">
            {/* Search Input */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search destinations, cities..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setDisplayCount(24); }}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-none bg-secondary/50 text-foreground text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:bg-secondary/80 transition-colors"
              />
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <button
                onClick={() => { setSelectedInterest(null); setDisplayCount(24); }}
                className={`px-5 py-2 rounded-full whitespace-nowrap font-body font-bold text-sm transition-colors ${
                  !selectedInterest ? "bg-primary text-white" : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                All
              </button>
              {["Adventure", "Beach", "Desert", "Heritage", "Hill", "Spiritual", "Wildlife", "Food", "Nature"].map(cat => (
                <button
                  key={cat}
                  onClick={() => { setSelectedInterest(cat as Interest); setDisplayCount(24); }}
                  className={`px-5 py-2 rounded-full whitespace-nowrap font-body font-bold text-sm transition-colors ${
                    selectedInterest === cat ? "bg-primary text-white" : "bg-secondary text-foreground hover:bg-secondary/80"
                  }`}
                >
                  {cat === "Hill" ? "Hill Stations" : cat === "Beach" ? "Beaches" : cat}
                </button>
              ))}
            </div>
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
                onClick={handleClearFilters}
                className="px-6 py-3 rounded-2xl bg-primary text-primary-foreground font-body font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {displayedDestinations.map((dest, i) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    index={i}
                    onClick={() => navigate(`/destination/${dest.id}`)}
                  />
                ))}
              </div>
              
              {displayCount < destinations.length && (
                <div className="flex justify-center mt-12">
                  <button 
                    onClick={() => setDisplayCount(prev => prev + 24)}
                    className="px-8 py-3 rounded-full border border-border bg-white text-foreground font-body font-bold shadow-sm hover:shadow-md hover:border-primary/50 transition-all active:scale-95"
                  >
                    Load More Destinations
                  </button>
                </div>
              )}
            </>
          )}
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