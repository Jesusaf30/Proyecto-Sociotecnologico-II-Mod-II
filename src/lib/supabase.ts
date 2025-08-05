import { createClient } from '@supabase/supabase-js';

// These environment variables will be available after connecting to Supabase
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Database = {
  public: {
    Tables: {
      courses: {
        Row: {
          id: string;
          title: string;
          description: string;
          long_description: string;
          instructor: string;
          duration: string;
          schedule: string;
          start_date: string;
          end_date: string;
          max_students: number;
          current_students: number;
          price: number;
          category_id: string;
          image_url: string;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          description: string;
          long_description: string;
          instructor: string;
          duration: string;
          schedule: string;
          start_date: string;
          end_date: string;
          max_students: number;
          current_students?: number;
          price: number;
          category_id: string;
          image_url: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          description?: string;
          long_description?: string;
          instructor?: string;
          duration?: string;
          schedule?: string;
          start_date?: string;
          end_date?: string;
          max_students?: number;
          current_students?: number;
          price?: number;
          category_id?: string;
          image_url?: string;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      categories: {
        Row: {
          id: string;
          name: string;
          description: string;
          color: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description: string;
          color: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string;
          color?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};