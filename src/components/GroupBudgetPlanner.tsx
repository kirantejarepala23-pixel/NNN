import { useState } from "react";
import { Users, Calendar, IndianRupee } from "lucide-react";
import { motion } from "framer-motion";

type MemberRange = "1-5" | "5-15" | "15-30" | "30+";
type BudgetTier = "low" | "mid" | "high";

const MEMBER_OPTIONS: { label: string; value: MemberRange; emoji: string }[] = [
  { label: "1–5 members", value: "1-5", emoji: "👨‍👩‍👧" },
  { label: "5–15 members", value: "5-15", emoji: "👨‍👩‍👧‍👦" },
  { label: "15–30 members", value: "15-30", emoji: "🏫" },
  { label: "30+ members", value: "30+", emoji: "🏢" },
];

const BUDGET_TIERS: { label: string; value: BudgetTier; emoji: string; desc: string }[] = [
  { label: "Low Budget", value: "low", emoji: "💰", desc: "Single bag • Hostels & buses" },
  { label: "Mid Range", value: "mid", emoji: "💰💰", desc: "2 bags • Hotels & trains" },
  { label: "High Range", value: "high", emoji: "💰💰💰", desc: "3 bags • Luxury & flights" },
];

// Per person per day costs in INR
const COSTS: Record<BudgetTier, { min: number; max: number }> = {
  low: { min: 800, max: 2000 },
  mid: { min: 2500, max: 5000 },
  high: { min: 6000, max: 15000 },
};

interface GroupBudgetPlannerProps {
  onEstimate?: (estimate: { members: MemberRange; days: number; budget: BudgetTier; totalMin: number; totalMax: number }) => void;
}

const GroupBudgetPlanner = ({ onEstimate }: GroupBudgetPlannerProps) => {
  const [members, setMembers] = useState<MemberRange | null>(null);
  const [days, setDays] = useState<number>(3);
  const [budgetTier, setBudgetTier] = useState<BudgetTier | null>(null);

  const memberCount = members === "1-5" ? 3 : members === "5-15" ? 10 : members === "15-30" ? 22 : members === "30+" ? 40 : 0;

  const estimate = budgetTier && members ? {
    totalMin: COSTS[budgetTier].min * memberCount * days,
    totalMax: COSTS[budgetTier].max * memberCount * days,
  } : null;

  return (
    <div className="bg-card rounded-3xl border border-border p-6 md:p-8 space-y-6">
      <h2 className="flex items-center gap-2 text-2xl font-display font-bold text-foreground">
        <Users className="w-6 h-6 text-primary" /> Plan Your Group Trip
      </h2>

      {/* Member Selection */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">How many travelers?</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {MEMBER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setMembers(opt.value)}
              className={`flex flex-col items-center gap-2 p-4 rounded-2xl border-2 transition-all ${
                members === opt.value
                  ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                  : "bg-card text-foreground border-border hover:border-primary/40"
              }`}
            >
              <span className="text-2xl">{opt.emoji}</span>
              <span className="font-body font-bold text-xs">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Days */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">
          <Calendar className="w-3.5 h-3.5 inline mr-1" /> Number of Days
        </h3>
        <div className="flex items-center gap-4">
          <input
            type="range"
            min={1}
            max={30}
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="flex-1 accent-primary"
          />
          <span className="font-display font-bold text-2xl text-primary w-16 text-center">{days}</span>
          <span className="text-sm font-body text-muted-foreground">day{days > 1 ? "s" : ""}</span>
        </div>
      </div>

      {/* Budget Tier */}
      <div>
        <h3 className="text-xs uppercase tracking-widest text-muted-foreground font-body font-bold mb-3">Budget Preference</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {BUDGET_TIERS.map((tier) => (
            <button
              key={tier.value}
              onClick={() => setBudgetTier(tier.value)}
              className={`flex flex-col items-center gap-2 p-5 rounded-2xl border-2 transition-all ${
                budgetTier === tier.value
                  ? tier.value === "low" ? "bg-secondary text-secondary-foreground border-secondary shadow-lg scale-105"
                  : tier.value === "mid" ? "bg-primary text-primary-foreground border-primary shadow-lg scale-105"
                  : "bg-accent text-accent-foreground border-accent shadow-lg scale-105"
                  : "bg-card text-foreground border-border hover:border-primary/40"
              }`}
            >
              <span className="text-3xl">{tier.emoji}</span>
              <span className="font-body font-bold text-sm">{tier.label}</span>
              <span className="text-xs font-body opacity-80">{tier.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Estimate */}
      {estimate && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20"
        >
          <h3 className="flex items-center gap-2 text-lg font-display font-bold text-foreground mb-2">
            <IndianRupee className="w-5 h-5 text-primary" /> Estimated Budget
          </h3>
          <p className="text-3xl font-display font-bold text-primary">
            ₹{estimate.totalMin.toLocaleString("en-IN")} — ₹{estimate.totalMax.toLocaleString("en-IN")}
          </p>
          <p className="text-sm font-body text-muted-foreground mt-2">
            For ~{memberCount} people × {days} days • {budgetTier === "low" ? "💰 Low budget" : budgetTier === "mid" ? "💰💰 Mid range" : "💰💰💰 High range"}
          </p>
        </motion.div>
      )}
    </div>
  );
};

export default GroupBudgetPlanner;
