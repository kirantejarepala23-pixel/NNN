import { useMemo } from "react";
import { useStates, useDestinations } from "@/hooks/useDestinations";
import { Map, Flag, Tags, ThermometerSun } from "lucide-react";

const CoverageReport = () => {
  const { data: states = [], isLoading: loadingStates } = useStates();
  const { data: destinations = [], isLoading: loadingDestinations } = useDestinations();

  const coverageData = useMemo(() => {
    if (!states.length || !destinations.length) return [];
    
    const data = states.map(state => {
      const stateDestinations = destinations.filter(d => d.state === state);
      return {
        state,
        count: stateDestinations.length,
      };
    });

    return data.sort((a, b) => b.count - a.count);
  }, [states, destinations]);

  const categoryData = useMemo(() => {
    if (!destinations.length) return [];
    const counts: Record<string, number> = {};
    destinations.forEach(d => {
      counts[d.category] = (counts[d.category] || 0) + 1;
    });
    return Object.entries(counts)
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5);
  }, [destinations]);

  const totalCoverage = destinations.length;
  const categoriesCount = categoryData.length;

  if (loadingStates || loadingDestinations) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-pulse text-center">
          <div className="w-16 h-16 rounded-full bg-primary/20 mx-auto mb-4" />
          <p className="text-muted-foreground font-body">Analyzing Coverage Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-10 pb-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="mb-10">
          <h1 className="text-4xl font-display font-bold text-foreground mb-2">Travel Coverage</h1>
          <p className="text-lg font-body text-muted-foreground">Comprehensive database statistics and regional distribution.</p>
        </div>

        {/* 4 Stat Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center text-primary mb-3">
              <Map className="w-6 h-6" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground">{totalCoverage}</p>
            <p className="font-body text-sm text-muted-foreground uppercase tracking-wider font-bold mt-1">Destinations</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-3">
              <Flag className="w-6 h-6" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground">{states.length}</p>
            <p className="font-body text-sm text-muted-foreground uppercase tracking-wider font-bold mt-1">States Covered</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-emerald-500 mb-3">
              <Tags className="w-6 h-6" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground">{categoriesCount}</p>
            <p className="font-body text-sm text-muted-foreground uppercase tracking-wider font-bold mt-1">Categories</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-border shadow-sm flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center text-purple-500 mb-3">
              <ThermometerSun className="w-6 h-6" />
            </div>
            <p className="text-3xl font-display font-bold text-foreground">25°C</p>
            <p className="font-body text-sm text-muted-foreground uppercase tracking-wider font-bold mt-1">Avg Temp</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Categories */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h2 className="text-xl font-display font-bold text-foreground mb-6">Top Categories</h2>
            <div className="space-y-6">
              {categoryData.map((cat, i) => (
                <div key={cat.name}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold font-body text-foreground">{cat.name}</span>
                    <span className="font-bold font-body text-muted-foreground">{cat.count} places</span>
                  </div>
                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        i === 0 ? "bg-orange-500" : 
                        i === 1 ? "bg-blue-500" : 
                        i === 2 ? "bg-emerald-500" : 
                        i === 3 ? "bg-purple-500" : "bg-slate-400"
                      }`} 
                      style={{ width: `${(cat.count / categoryData[0].count) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Destinations by State */}
          <div className="bg-white rounded-3xl p-8 border border-border shadow-sm">
            <h2 className="text-xl font-display font-bold text-foreground mb-6">Destinations by State</h2>
            <div className="space-y-6 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
              {coverageData.slice(0, 10).map((data) => (
                <div key={data.state}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold font-body text-foreground">{data.state}</span>
                    <span className="font-bold font-body text-primary bg-orange-50 px-2 py-0.5 rounded text-sm">{data.count}</span>
                  </div>
                  <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full" 
                      style={{ width: `${Math.max(10, (data.count / coverageData[0].count) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoverageReport;
