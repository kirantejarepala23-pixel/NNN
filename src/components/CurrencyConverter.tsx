import { useState, useMemo } from "react";
import { IndianRupee, ArrowRightLeft } from "lucide-react";

// Approximate INR conversion rates (as of 2026 reference). Editable.
const RATES: Record<string, { symbol: string; rate: number; label: string }> = {
  USD: { symbol: "$", rate: 0.012, label: "US Dollar" },
  EUR: { symbol: "€", rate: 0.011, label: "Euro" },
  GBP: { symbol: "£", rate: 0.0095, label: "British Pound" },
  AED: { symbol: "د.إ", rate: 0.044, label: "UAE Dirham" },
  JPY: { symbol: "¥", rate: 1.85, label: "Japanese Yen" },
  AUD: { symbol: "A$", rate: 0.018, label: "Australian Dollar" },
  CAD: { symbol: "C$", rate: 0.016, label: "Canadian Dollar" },
  SGD: { symbol: "S$", rate: 0.016, label: "Singapore Dollar" },
  CNY: { symbol: "¥", rate: 0.087, label: "Chinese Yuan" },
};

interface Props {
  /** INR amount to convert (default 10000) */
  defaultInr?: number;
}

const CurrencyConverter = ({ defaultInr = 10000 }: Props) => {
  const [inr, setInr] = useState(defaultInr);
  const [code, setCode] = useState("USD");

  const converted = useMemo(() => {
    const r = RATES[code];
    return (inr * r.rate).toFixed(2);
  }, [inr, code]);

  return (
    <div className="rounded-3xl glass-panel border border-border p-5 space-y-4">
      <div className="flex items-center gap-2">
        <ArrowRightLeft className="w-5 h-5 text-primary" />
        <h3 className="font-display font-bold text-foreground text-lg">Currency Converter</h3>
      </div>
      <p className="text-xs font-body text-muted-foreground">For foreign travellers — convert trip cost from Indian Rupees.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <label className="block">
          <span className="text-xs font-body text-muted-foreground">Amount (INR)</span>
          <div className="mt-1 flex items-center gap-2 px-3 py-2.5 rounded-2xl border border-border bg-card">
            <IndianRupee className="w-4 h-4 text-primary" />
            <input
              type="number"
              value={inr}
              min={0}
              onChange={(e) => setInr(Math.max(0, Number(e.target.value) || 0))}
              className="w-full bg-transparent outline-none font-body text-foreground"
            />
          </div>
        </label>
        <label className="block">
          <span className="text-xs font-body text-muted-foreground">Convert to</span>
          <select
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="mt-1 w-full px-3 py-2.5 rounded-2xl border border-border bg-card font-body text-foreground"
          >
            {Object.entries(RATES).map(([c, r]) => (
              <option key={c} value={c}>
                {r.symbol} {c} — {r.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="p-4 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 text-center">
        <p className="text-xs font-body text-muted-foreground">Approximate value</p>
        <p className="text-3xl font-display font-bold text-foreground">
          {RATES[code].symbol} {converted}
        </p>
        <p className="text-xs font-body text-muted-foreground mt-1">
          ₹{inr.toLocaleString("en-IN")} ≈ {RATES[code].symbol}{converted} {code}
        </p>
      </div>
    </div>
  );
};

export default CurrencyConverter;
