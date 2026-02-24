import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type WeatherCategory = "Hot" | "Cold" | "Moderate" | "Coastal";
export type Interest = "Food" | "Heritage" | "Nature" | "Adventure";
export type BudgetRange = "Budget" | "Mid-Range" | "Luxury";

export interface Destination {
  id: string;
  name: string;
  state: string;
  region: string;
  category: string;
  description: string;
  image: string;
  lat: number;
  lon: number;
  weather_category: string;
  budget: string;
  interests: string[];
  attractions: string[];
  cuisine: string[];
  shopping: string[];
  tips: string[];
  best_time: string;
  best_months: number[];
}

interface Filters {
  weather?: WeatherCategory | null;
  budget?: BudgetRange | null;
  interest?: Interest | null;
  month?: number | null;
  search?: string;
  state?: string | null;
}

export function useDestinations(filters: Filters = {}) {
  return useQuery({
    queryKey: ["destinations", filters],
    queryFn: async () => {
      let query = supabase
        .from("destinations")
        .select("*")
        .order("name");

      if (filters.weather) {
        query = query.eq("weather_category", filters.weather);
      }
      if (filters.budget) {
        query = query.eq("budget", filters.budget);
      }
      if (filters.interest) {
        query = query.contains("interests", [filters.interest]);
      }
      if (filters.month) {
        query = query.contains("best_months", [filters.month]);
      }
      if (filters.search) {
        query = query.or(`name.ilike.%${filters.search}%,state.ilike.%${filters.search}%`);
      }
      if (filters.state) {
        query = query.eq("state", filters.state);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data || []) as Destination[];
    },
    staleTime: 5 * 60 * 1000,
  });
}

export function useDestination(id: string) {
  return useQuery({
    queryKey: ["destination", id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("destinations")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data as Destination;
    },
    enabled: !!id,
  });
}

export function useStates() {
  return useQuery({
    queryKey: ["states"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("destinations")
        .select("state")
        .order("state");
      if (error) throw error;
      const unique = [...new Set((data || []).map(d => d.state))];
      return unique;
    },
    staleTime: 30 * 60 * 1000,
  });
}
