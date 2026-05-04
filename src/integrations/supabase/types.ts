export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
  }
  public: {
    Tables: {
      destinations: {
        Row: {
          attractions: string[] | null
          best_months: number[] | null
          best_time: string
          budget: string
          category: string
          closing_time: string | null
          connectivity_note: string | null
          created_at: string
          cuisine: string[] | null
          description: string
          foreigner_fee: string | null
          has_internet: boolean | null
          id: string
          image: string
          indian_fee: string | null
          interests: string[] | null
          lat: number
          lon: number
          luggage_tips: string[] | null
          name: string
          opening_time: string | null
          photos: string[] | null
          region: string
          shopping: string[] | null
          state: string
          tips: string[] | null
          weather_category: string
        }
        Insert: {
          attractions?: string[] | null
          best_months?: number[] | null
          best_time?: string
          budget?: string
          category?: string
          closing_time?: string | null
          connectivity_note?: string | null
          created_at?: string
          cuisine?: string[] | null
          description?: string
          foreigner_fee?: string | null
          has_internet?: boolean | null
          id?: string
          image?: string
          indian_fee?: string | null
          interests?: string[] | null
          lat?: number
          lon?: number
          luggage_tips?: string[] | null
          name: string
          opening_time?: string | null
          photos?: string[] | null
          region?: string
          shopping?: string[] | null
          state: string
          tips?: string[] | null
          weather_category?: string
        }
        Update: {
          attractions?: string[] | null
          best_months?: number[] | null
          best_time?: string
          budget?: string
          category?: string
          closing_time?: string | null
          connectivity_note?: string | null
          created_at?: string
          cuisine?: string[] | null
          description?: string
          foreigner_fee?: string | null
          has_internet?: boolean | null
          id?: string
          image?: string
          indian_fee?: string | null
          interests?: string[] | null
          lat?: number
          lon?: number
          luggage_tips?: string[] | null
          name?: string
          opening_time?: string | null
          photos?: string[] | null
          region?: string
          shopping?: string[] | null
          state?: string
          tips?: string[] | null
          weather_category?: string
        }
        Relationships: []
      }
      sub_places: {
        Row: {
          closing_time: string | null
          created_at: string
          description: string
          destination_id: string
          entry_fee: string | null
          foreigner_fee: string | null
          id: string
          image: string
          indian_fee: string | null
          lat: number
          lon: number
          name: string
          opening_time: string | null
          rating: number | null
          timings: string | null
        }
        Insert: {
          closing_time?: string | null
          created_at?: string
          description?: string
          destination_id: string
          entry_fee?: string | null
          foreigner_fee?: string | null
          id?: string
          image?: string
          indian_fee?: string | null
          lat?: number
          lon?: number
          name: string
          opening_time?: string | null
          rating?: number | null
          timings?: string | null
        }
        Update: {
          closing_time?: string | null
          created_at?: string
          description?: string
          destination_id?: string
          entry_fee?: string | null
          foreigner_fee?: string | null
          id?: string
          image?: string
          indian_fee?: string | null
          lat?: number
          lon?: number
          name?: string
          opening_time?: string | null
          rating?: number | null
          timings?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sub_places_destination_id_fkey"
            columns: ["destination_id"]
            isOneToOne: false
            referencedRelation: "destinations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
