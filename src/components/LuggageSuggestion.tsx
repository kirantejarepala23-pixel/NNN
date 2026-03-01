import { Luggage } from "lucide-react";

interface LuggageSuggestionProps {
  weatherCategory: string;
  budget: string;
  tips: string[];
}

const DEFAULT_TIPS: Record<string, string[]> = {
  Hot: ["Light cotton clothes", "Sunscreen & sunglasses", "Comfortable walking shoes", "Water bottle", "Hat or cap"],
  Cold: ["Warm layers & thermals", "Heavy jacket or parka", "Woolen socks & gloves", "Sturdy boots", "Lip balm & moisturizer"],
  Moderate: ["Mix of light & warm clothing", "Rain jacket (just in case)", "Comfortable shoes", "Light scarf or shawl"],
  Coastal: ["Swimwear & beach sandals", "Sunscreen SPF 50+", "Light cotton outfits", "Waterproof phone pouch", "Towel"],
};

const BUDGET_TIPS: Record<string, string> = {
  Budget: "💰 Pack light — one bag is enough! Carry reusable water bottle & snacks to save money.",
  "Mid-Range": "💰💰 Two bags recommended — pack versatile outfits and a small daypack for excursions.",
  Luxury: "💰💰💰 Pack freely — three bags with formal & casual wear. Most luxury hotels offer laundry service.",
};

const LuggageSuggestion = ({ weatherCategory, budget, tips }: LuggageSuggestionProps) => {
  const weatherTips = tips.length > 0 ? tips : DEFAULT_TIPS[weatherCategory] || DEFAULT_TIPS.Moderate;
  const budgetTip = BUDGET_TIPS[budget] || BUDGET_TIPS.Budget;

  return (
    <div className="p-6 rounded-2xl bg-card border border-border">
      <h3 className="flex items-center gap-2 text-xl font-display font-bold text-foreground mb-4">
        <Luggage className="w-5 h-5 text-primary" /> What to Pack
      </h3>
      <p className="text-sm font-body text-accent font-bold mb-3">{budgetTip}</p>
      <div className="flex flex-wrap gap-2">
        {weatherTips.map((tip) => (
          <span key={tip} className="px-3 py-2 rounded-xl bg-muted text-muted-foreground text-xs font-body font-bold">
            🎒 {tip}
          </span>
        ))}
      </div>
    </div>
  );
};

export default LuggageSuggestion;
