import { motion } from "framer-motion";
import { Sun, Snowflake, Cloud, Waves, Utensils, Landmark, Trees, Mountain } from "lucide-react";
import type { WeatherCategory, Interest, BudgetRange } from "@/data/destinations";

interface FilterBarProps {
  selectedWeather: WeatherCategory | null;
  setSelectedWeather: (w: WeatherCategory | null) => void;
  selectedBudget: BudgetRange | null;
  setSelectedBudget: (b: BudgetRange | null) => void;
  selectedInterest: Interest | null;
  setSelectedInterest: (i: Interest | null) => void;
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
    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium font-body transition-all duration-200 border ${
      active
        ? "bg-primary text-primary-foreground border-primary shadow-md"
        : "bg-card text-muted-foreground border-border hover:border-primary/40 hover:text-foreground"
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
}: FilterBarProps) => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <div className="bg-card rounded-2xl border border-border p-6 space-y-5" style={{ boxShadow: "var(--shadow-card)" }}>
        {/* Weather */}
        <div>
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-body font-semibold mb-3">Weather</h3>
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

        {/* Interests */}
        <div>
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-body font-semibold mb-3">Interests</h3>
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
          <h3 className="text-xs uppercase tracking-wider text-muted-foreground font-body font-semibold mb-3">Budget</h3>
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
    </motion.section>
  );
};

export default FilterBar;
