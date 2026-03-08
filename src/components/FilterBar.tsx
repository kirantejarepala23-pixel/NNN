import { motion } from "framer-motion";
import { Sun, Snowflake, Cloud, Waves, Utensils, Landmark, Trees, Mountain, Calendar, MapPin } from "lucide-react";
import type { WeatherCategory, Interest, BudgetRange } from "@/hooks/useDestinations";
import { useStates } from "@/hooks/useDestinations";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
];

interface FilterBarProps {
  selectedWeather: WeatherCategory | null;
  setSelectedWeather: (w: WeatherCategory | null) => void;
  selectedBudget: BudgetRange | null;
  setSelectedBudget: (b: BudgetRange | null) => void;
  selectedInterest: Interest | null;
  setSelectedInterest: (i: Interest | null) => void;
  selectedMonth: number | null;
  setSelectedMonth: (m: number | null) => void;
  selectedState: string | null;
  setSelectedState: (s: string | null) => void;
}

const weatherFilters: { label: WeatherCategory; icon: React.ReactNode }[] = [
  { label: "Hot", icon: <Sun className="w-4 h-4" /> },
  { label: "Cold", icon: <Snowflake className="w-4 h-4" /> },
  { label: "Moderate", icon: <Cloud className="w-4 h-4" /> },
  { label: "Coastal", icon: <Waves className="w-4 h-4" /> },
];

const interestFilters: { label: Interest; icon: React.ReactNode }[] = [
  { label: "Food", icon: <Utensils className="w-4 h-4" /> },
  { label: "Heritage", icon: <Landmark className="w-4 h-4" /> },
  { label: "Nature", icon: <Trees className="w-4 h-4" /> },
  { label: "Adventure", icon: <Mountain className="w-4 h-4" /> },
];

const budgetFilters: BudgetRange[] = ["Budget", "Mid-Range", "Luxury"];

const FilterChip = ({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) => (
  <button
    onClick={onClick}
    className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-semibold font-body transition-all duration-300 border ${
      active
        ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
        : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground hover:shadow-md"
    }`}
  >
    {children}
  </button>
);

const FilterBar = ({
  selectedWeather,
  setSelectedWeather,
  selectedBudget,
  setSelectedBudget,
  selectedInterest,
  setSelectedInterest,
  selectedMonth,
  setSelectedMonth,
  selectedState,
  setSelectedState,
}: FilterBarProps) => {
  const { data: states = [] } = useStates();

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <div className="glass-panel rounded-3xl border border-border p-6 md:p-8 space-y-6 rainbow-border" style={{ boxShadow: "var(--shadow-card)" }}>
        {/* State Selector */}
        <div>
          <h3 className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">
            <MapPin className="w-3.5 h-3.5" /> Filter by State
          </h3>
          <Select
            value={selectedState || "all"}
            onValueChange={(v) => setSelectedState(v === "all" ? null : v)}
          >
            <SelectTrigger className="w-full md:w-72 rounded-2xl border-border bg-card text-foreground font-body">
              <SelectValue placeholder="All States" />
            </SelectTrigger>
            <SelectContent className="max-h-64">
              <SelectItem value="all">All States</SelectItem>
              {states.map((s) => (
                <SelectItem key={s} value={s}>{s}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Month Selector */}
        <div>
          <h3 className="flex items-center gap-2 text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">
            <Calendar className="w-3.5 h-3.5" /> When are you traveling?
          </h3>
          <div className="flex flex-wrap gap-2">
            {MONTHS.map((m, i) => (
              <FilterChip
                key={m}
                active={selectedMonth === i + 1}
                onClick={() => setSelectedMonth(selectedMonth === i + 1 ? null : i + 1)}
              >
                {m}
              </FilterChip>
            ))}
          </div>
        </div>

        {/* Weather */}
        <div>
          <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">Weather Preference</h3>
          <div className="flex flex-wrap gap-2">
            {weatherFilters.map((w) => (
              <FilterChip
                key={w.label}
                active={selectedWeather === w.label}
                onClick={() => setSelectedWeather(selectedWeather === w.label ? null : w.label)}
              >
                {w.icon}
                {w.label}
              </FilterChip>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Interests */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">Interests</h3>
            <div className="flex flex-wrap gap-2">
              {interestFilters.map((i) => (
                <FilterChip
                  key={i.label}
                  active={selectedInterest === i.label}
                  onClick={() => setSelectedInterest(selectedInterest === i.label ? null : i.label)}
                >
                  {i.icon}
                  {i.label}
                </FilterChip>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div>
            <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">Budget</h3>
            <div className="flex flex-wrap gap-2">
              {budgetFilters.map((b) => (
                <FilterChip
                  key={b}
                  active={selectedBudget === b}
                  onClick={() => setSelectedBudget(selectedBudget === b ? null : b)}
                >
                  {b === "Budget" ? "💰" : b === "Mid-Range" ? "💰💰" : "💰💰💰"} {b}
                </FilterChip>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default FilterBar;
