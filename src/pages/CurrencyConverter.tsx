import { useState, useEffect } from "react";
import { ArrowLeft, ArrowRightLeft, DollarSign, Euro, IndianRupee, PoundSterling } from "lucide-react";
import { useCurrency, exchangeRates, currencySymbols, type Currency } from "@/hooks/useCurrency";

const CurrencyConverter = () => {
  const { currency, setCurrency, format } = useCurrency();
  const [amount, setAmount] = useState<string>("1");
  
  // Local state for the converter widget, separate from global app currency
  const [fromCurrency, setFromCurrency] = useState<Currency>("USD");
  const [toCurrency, setToCurrency] = useState<Currency>("INR");

  // Calculate the live conversion
  const convertedAmount = (() => {
    const numAmount = parseFloat(amount) || 0;
    // Step 1: Convert to INR (base)
    // fromCurrency -> INR: 1 INR = exchangeRates[fromCurrency] of fromCurrency
    // So: amount INR = amount / exchangeRates[fromCurrency]
    const inInr = numAmount / exchangeRates[fromCurrency];
    
    // Step 2: Convert INR to toCurrency
    const result = inInr * exchangeRates[toCurrency];
    return result;
  })();

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getIcon = (c: Currency) => {
    switch(c) {
      case "USD": return <DollarSign className="w-5 h-5" />;
      case "EUR": return <Euro className="w-5 h-5" />;
      case "GBP": return <PoundSterling className="w-5 h-5" />;
      default: return <IndianRupee className="w-5 h-5" />;
    }
  };

  // Quick conversion tables
  const quickAmounts = [1, 5, 10, 50, 100, 500, 1000];

  return (
    <div className="min-h-screen bg-background pt-10 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="mb-10 text-center">
          <h1 className="text-4xl font-display font-bold text-foreground mb-3">Currency Converter</h1>
          <p className="text-lg font-body text-muted-foreground">Live exchange rates for your travel planning.</p>
        </div>

        {/* Main Calculator */}
        <div className="bg-white rounded-3xl p-8 border border-border shadow-sm mb-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 relative z-10">
            {/* From Box */}
            <div className="flex-1 w-full bg-secondary/20 p-6 rounded-2xl border border-border">
              <label className="block text-sm font-bold font-body text-muted-foreground mb-2">Amount</label>
              <div className="flex items-center gap-4 bg-white p-3 rounded-xl border border-border focus-within:border-primary/50 transition-colors">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full text-2xl font-display font-bold text-foreground bg-transparent outline-none"
                  min="0"
                />
                <div className="h-8 w-px bg-border"></div>
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value as Currency)}
                  className="bg-transparent text-lg font-bold text-foreground outline-none cursor-pointer"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <button 
              onClick={handleSwap}
              className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform shrink-0 mt-4 md:mt-0"
            >
              <ArrowRightLeft className="w-5 h-5" />
            </button>

            {/* To Box */}
            <div className="flex-1 w-full bg-secondary/20 p-6 rounded-2xl border border-border">
              <label className="block text-sm font-bold font-body text-muted-foreground mb-2">Converted</label>
              <div className="flex items-center gap-4 bg-white/50 p-3 rounded-xl border border-transparent">
                <div className="w-full text-2xl font-display font-bold text-primary truncate">
                  {convertedAmount.toFixed(2)}
                </div>
                <div className="h-8 w-px bg-border"></div>
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value as Currency)}
                  className="bg-transparent text-lg font-bold text-foreground outline-none cursor-pointer"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                  <option value="INR">INR</option>
                </select>
              </div>
            </div>
          </div>

          <div className="mt-6 text-center text-sm font-body text-muted-foreground relative z-10">
            1 {fromCurrency} = {(exchangeRates[toCurrency] / exchangeRates[fromCurrency]).toFixed(4)} {toCurrency}
          </div>
        </div>

        {/* Quick Conversions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* Table 1: USD to INR (or fromCurrency to toCurrency) */}
          <div className="bg-white rounded-3xl p-6 border border-border shadow-sm">
            <h3 className="text-lg font-display font-bold text-foreground mb-4 border-b border-border pb-3 flex items-center gap-2">
              {getIcon(fromCurrency)} {fromCurrency} to {toCurrency}
            </h3>
            <div className="space-y-3">
              {quickAmounts.map(amt => (
                <div key={amt} className="flex justify-between items-center text-sm font-body">
                  <span className="font-bold text-muted-foreground">{currencySymbols[fromCurrency]} {amt}</span>
                  <span className="font-bold text-foreground">
                    {currencySymbols[toCurrency]} {((amt / exchangeRates[fromCurrency]) * exchangeRates[toCurrency]).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Table 2: INR to USD (or toCurrency to fromCurrency) */}
          <div className="bg-white rounded-3xl p-6 border border-border shadow-sm">
            <h3 className="text-lg font-display font-bold text-foreground mb-4 border-b border-border pb-3 flex items-center gap-2">
              {getIcon(toCurrency)} {toCurrency} to {fromCurrency}
            </h3>
            <div className="space-y-3">
              {quickAmounts.map(amt => {
                // If it's INR, use larger quick amounts to make sense
                const displayAmt = toCurrency === 'INR' ? amt * 100 : amt;
                return (
                  <div key={amt} className="flex justify-between items-center text-sm font-body">
                    <span className="font-bold text-muted-foreground">{currencySymbols[toCurrency]} {displayAmt}</span>
                    <span className="font-bold text-foreground">
                      {currencySymbols[fromCurrency]} {((displayAmt / exchangeRates[toCurrency]) * exchangeRates[fromCurrency]).toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Global App Currency Reminder */}
        <div className="bg-secondary/20 rounded-2xl p-6 border border-border text-center flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-bold font-body text-foreground">Site-wide Display Currency</h4>
            <p className="text-sm font-body text-muted-foreground">Currently showing prices in {currency} across the app.</p>
          </div>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value as Currency)}
            className="bg-white border border-border text-foreground text-sm font-body font-bold py-2 px-4 rounded-xl shadow-sm focus:outline-none focus:border-primary/50"
          >
            <option value="INR">₹ INR</option>
            <option value="USD">$ USD</option>
            <option value="EUR">€ EUR</option>
            <option value="GBP">£ GBP</option>
          </select>
        </div>

      </div>
    </div>
  );
};

export default CurrencyConverter;
