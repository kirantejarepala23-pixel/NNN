import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRightLeft, IndianRupee, TrendingUp } from "lucide-react";
import NavBar from "@/components/NavBar";

const RATES: Record<string, { symbol: string; toInr: number; label: string }> = {
  INR: { symbol: "₹", toInr: 1, label: "Indian Rupee" },
  USD: { symbol: "$", toInr: 83.5, label: "US Dollar" },
  EUR: { symbol: "€", toInr: 91, label: "Euro" },
  GBP: { symbol: "£", toInr: 105, label: "British Pound" },
  JPY: { symbol: "¥", toInr: 0.55, label: "Japanese Yen" },
  AUD: { symbol: "A$", toInr: 55, label: "Australian Dollar" },
  CAD: { symbol: "C$", toInr: 62, label: "Canadian Dollar" },
  AED: { symbol: "د.إ", toInr: 22.7, label: "UAE Dirham" },
};

const PRESETS = [50, 100, 200, 500, 1000, 5000, 10000, 50000];

const CurrencyPage = () => {
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState("INR");
  const [to, setTo] = useState("USD");

  const convert = (amt: number, src: string, dst: string) => {
    const inr = amt * RATES[src].toInr;
    return inr / RATES[dst].toInr;
  };

  const result = useMemo(() => convert(amount, from, to), [amount, from, to]);
  const swap = () => { setFrom(to); setTo(from); };

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <div className="container mx-auto px-4 py-10 max-w-6xl">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Currency Converter</h1>
          <p className="text-muted-foreground mt-1">Convert travel costs instantly across 8 major currencies.</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mt-8">
          <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-xl font-bold mb-5">
              <ArrowRightLeft className="w-5 h-5 text-primary" /> Convert
            </h2>

            <label className="block">
              <span className="text-sm font-semibold">Amount</span>
              <div className="mt-2 flex items-center gap-2 px-4 py-3 rounded-xl border border-border bg-muted/30">
                <span className="text-muted-foreground">{RATES[from].symbol}</span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(Math.max(0, Number(e.target.value) || 0))}
                  className="flex-1 bg-transparent outline-none font-semibold"
                />
              </div>
            </label>

            <div className="flex flex-wrap gap-2 mt-3">
              {PRESETS.map((p) => (
                <button
                  key={p}
                  onClick={() => setAmount(p)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                    amount === p ? "bg-primary text-primary-foreground" : "bg-muted text-foreground/70 hover:bg-muted/70"
                  }`}
                >
                  {RATES[from].symbol}{p >= 1000 ? `${p / 1000}K` : p}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-[1fr_auto_1fr] items-end gap-2 mt-5">
              <label>
                <span className="text-sm font-semibold">From</span>
                <select value={from} onChange={(e) => setFrom(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-card">
                  {Object.entries(RATES).map(([c, r]) => <option key={c} value={c}>{c} – {r.label}</option>)}
                </select>
              </label>
              <button onClick={swap} className="mb-1 p-2.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/20" aria-label="Swap">
                <ArrowRightLeft className="w-4 h-4" />
              </button>
              <label>
                <span className="text-sm font-semibold">To</span>
                <select value={to} onChange={(e) => setTo(e.target.value)} className="mt-1 w-full px-3 py-2.5 rounded-xl border border-border bg-card">
                  {Object.entries(RATES).map(([c, r]) => <option key={c} value={c}>{c} – {r.label}</option>)}
                </select>
              </label>
            </div>

            <div className="mt-6 rounded-2xl bg-primary text-primary-foreground p-6">
              <p className="text-sm opacity-90">{RATES[from].symbol}{amount.toLocaleString()} {from} =</p>
              <p className="text-4xl font-bold mt-1">{RATES[to].symbol}{result.toFixed(2)}</p>
              <p className="text-sm opacity-90 mt-1">{to}</p>
            </div>
          </div>

          <div className="rounded-2xl bg-card border border-border p-6 shadow-sm">
            <h2 className="flex items-center gap-2 text-xl font-bold mb-5">
              <TrendingUp className="w-5 h-5 text-primary" /> All Rates for {RATES[from].symbol}{amount.toLocaleString()} {from}
            </h2>
            <div className="space-y-2">
              {Object.entries(RATES).filter(([c]) => c !== from).map(([code, r]) => {
                const v = convert(amount, from, code);
                const oneUnit = convert(1, from, code);
                return (
                  <div
                    key={code}
                    className={`flex items-center gap-3 p-4 rounded-xl border ${
                      code === to ? "border-primary bg-primary/5" : "border-border bg-muted/30"
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-card flex items-center justify-center font-bold text-lg shadow-sm">
                      {r.symbol}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold">{code}</p>
                      <p className="text-xs text-muted-foreground">{r.label}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold">{r.symbol}{v.toFixed(2)}</p>
                      <p className="text-xs text-muted-foreground">1 {from} = {r.symbol}{oneUnit.toFixed(4)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CurrencyPage;
