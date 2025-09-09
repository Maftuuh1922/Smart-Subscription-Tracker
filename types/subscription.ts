export interface Subscription {
  id: string;
  user_id: string;
  name: string;
  price: number;
  cycle: 'monthly' | 'yearly';
  next_due_date: string;
  category?: string | null;
  description?: string | null;
  is_active?: boolean;
  created_at: string;
  updated_at: string;
}

export interface Profile {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  monthly_total: number;
  yearly_total: number;
  upcoming_subscriptions: Subscription[];
  subscription_count: number;
}
