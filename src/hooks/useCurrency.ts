import { useState, useEffect } from 'react';

export type Currency = 'INR' | 'USD' | 'EUR' | 'GBP';

export const exchangeRates: Record<Currency, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095
};

export const currencySymbols: Record<Currency, string> = {
  INR: '₹',
  USD: '$',
  EUR: '€',
  GBP: '£'
};

export function useCurrency() {
  const [currency, setCurrencyState] = useState<Currency>(() => {
    return (localStorage.getItem('tourmate-currency') as Currency) || 'INR';
  });

  useEffect(() => {
    const handleStorageChange = () => {
      setCurrencyState((localStorage.getItem('tourmate-currency') as Currency) || 'INR');
    };
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('currency-change', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('currency-change', handleStorageChange);
    };
  }, []);

  const setCurrency = (c: Currency) => {
    localStorage.setItem('tourmate-currency', c);
    setCurrencyState(c);
    window.dispatchEvent(new Event('currency-change'));
  };

  const convert = (amountInr: number) => {
    return (amountInr * exchangeRates[currency]).toFixed(2);
  };

  const format = (amountInr: number) => {
    const converted = amountInr * exchangeRates[currency];
    if (currency === 'INR') return `${currencySymbols[currency]}${Math.round(converted).toLocaleString('en-IN')}`;
    return `${currencySymbols[currency]}${converted.toFixed(2)}`;
  };

  return { 
    currency, 
    setCurrency, 
    convert, 
    format, 
    symbol: currencySymbols[currency],
    rate: exchangeRates[currency]
  };
}
