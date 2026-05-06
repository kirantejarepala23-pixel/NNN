import { useMemo } from "react";
import { motion } from "framer-motion";
import { TrendingUp, BarChart3, MapPin, AlertCircle } from "lucide-react";
import NavBar from "@/components/NavBar";
import { useDestinations } from "@/hooks/useDestinations";

// Region map for state grouping
const REGION_MAP: Record<string, string> = {
  "Jammu and Kashmir": "North", "Ladakh": "North", "Himachal Pradesh": "North", "Uttarakhand": "North",
  "Punjab": "North", "Haryana": "North", "Delhi": "North", "Uttar Pradesh": "North", "Chandigarh": "North",
  "Rajasthan": "West", "Gujarat": "West", "Maharashtra": "West", "Goa": "West",
  "Daman and Diu": "West", "Dadra and Nagar Haveli": "West",
  "Karnataka": "South", "Kerala": "South", "Tamil Nadu": "South", "Andhra Pradesh": "South",
  "Telangana": "South", "Puducherry": "South", "Lakshadweep": "South",
  "West Bengal": "East", "Bihar": "East", "Jharkhand": "East", "Odisha": "East", "Sikkim": "East",
  "Andaman and Nicobar Islands": "East",
  "Assam": "Northeast", "Arunachal Pradesh": "Northeast", "Meghalaya": "Northeast",
  "Manipur": "Northeast", "Mizoram": "Northeast", "Nagaland": "Northeast", "Tripura": "Northeast",
  "Madhya Pradesh": "Central", "Chhattisgarh": "Central",
};

const REGION_COLORS: Record<string, string> = {
  North: "bg-blue-500", South: "bg-emerald-500", East: "bg-amber-500",
  West: "bg-orange-500", Northeast: "bg-fuchsia-500", Central: "bg-cyan-500",
};

const Coverage = () => {
  const { data: all = [], isLoading } = useDestinations({});

  const stats = useMemo(() => {
    const stateCounts: Record<string, number> = {};
    all.forEach((d) => { stateCounts[d.state] = (stateCounts[d.state] || 0) + 1; });
    const states = Object.entries(stateCounts).sort((a, b) => b[1] - a[1]);
    const wellCovered = states.filter(([, c]) => c >= 30).length;
    const needsExpansion = states.filter(([, c]) => c < 15).length;

    const regionCounts: Record<string, { count: number; states: Set<string> }> = {};
    Object.entries(stateCounts).forEach(([s, c]) => {
      const r = REGION_MAP[s] || "Other";
      if (!regionCounts[r]) regionCounts[r] = { count: 0, states: new Set() };
      regionCounts[r].count += c;
      regionCounts[r].states.add(s);
    });

    const max = Math.max(...states.map(([, c]) => c), 1);
    return { states, wellCovered, needsExpansion, regionCounts, max, total: all.length };
  }, [all]);

  return (
    <div className="min-h-screen bg-background">
      <NavBar />

      <div className="container mx-auto px-4 py-10 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Coverage Report</h1>
          <p className="text-muted-foreground mt-1">Database coverage across Indian states — helping identify areas for expansion.</p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          {[
            { v: stats.total, l: "Total Destinations", c: "text-primary" },
            { v: stats.states.length, l: "States Covered", c: "text-blue-500" },
            { v: stats.wellCovered, l: "Well-Covered States", c: "text-emerald-500" },
            { v: stats.needsExpansion, l: "Needs Expansion", c: "text-rose-500" },
          ].map((s) => (
            <div key={s.l} className="rounded-2xl bg-card border border-border p-5 shadow-sm">
              <p className={`text-3xl md:text-4xl font-bold ${s.c}`}>{isLoading ? "…" : s.v}</p>
              <p className="text-sm text-muted-foreground mt-1">{s.l}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl bg-card border border-border p-6 mt-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground mb-5">
            <TrendingUp className="w-5 h-5 text-primary" /> Coverage by Region
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {Object.entries(stats.regionCounts).sort((a, b) => b[1].count - a[1].count).map(([r, data]) => (
              <div key={r} className="text-center p-4 rounded-xl bg-muted/40">
                <span className={`inline-block w-3 h-3 rounded-full ${REGION_COLORS[r] || "bg-muted"}`} />
                <p className="text-2xl font-bold text-foreground mt-2">{data.count}</p>
                <p className="text-sm font-semibold">{r}</p>
                <p className="text-xs text-muted-foreground">{data.states.size} states</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-card border border-border p-6 mt-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-xl font-bold text-foreground mb-5">
            <BarChart3 className="w-5 h-5 text-primary" /> State-wise Coverage
          </h2>
          <div className="space-y-2.5">
            {stats.states.map(([state, count]) => {
              const pct = (count / stats.max) * 100;
              const status = count >= 30 ? "bg-emerald-500" : count >= 15 ? "bg-blue-500" : "bg-rose-500";
              return (
                <div key={state} className="grid grid-cols-[180px_1fr_60px] items-center gap-3">
                  <div className="flex items-center gap-2 truncate">
                    <MapPin className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
                    <span className="text-sm font-semibold truncate">{state}</span>
                  </div>
                  <div className="h-3 rounded-full bg-muted overflow-hidden">
                    <div className={`h-full rounded-full ${status} transition-all`} style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-sm font-bold text-right">{count}</span>
                </div>
              );
            })}
          </div>
        </div>

        {stats.needsExpansion > 0 && (
          <div className="rounded-2xl bg-rose-50 dark:bg-rose-950/20 border border-rose-200 dark:border-rose-900 p-5 mt-6">
            <h3 className="flex items-center gap-2 font-bold text-foreground">
              <AlertCircle className="w-5 h-5 text-rose-500" /> Expansion Opportunities
            </h3>
            <p className="text-sm text-muted-foreground mt-2">
              {stats.needsExpansion} state{stats.needsExpansion > 1 ? "s have" : " has"} fewer than 15 destinations and would benefit from additional coverage of district headquarters and tehsil-level towns.
            </p>
            <div className="flex flex-wrap gap-2 mt-3">
              {stats.states.filter(([, c]) => c < 15).map(([s, c]) => (
                <span key={s} className="px-3 py-1 rounded-full bg-card text-foreground text-xs font-semibold border border-rose-200 dark:border-rose-900">
                  {s} <span className="text-rose-500">({c})</span>
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Coverage;
