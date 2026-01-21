
export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
  category: string;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  time: string;
  taken: boolean;
  icon: string;
}

export interface HealthStat {
  label: string;
  value: string;
  unit: string;
  trend: 'up' | 'down' | 'neutral';
  color: string;
}

export enum NavigationTab {
  HOME = 'home',
  REMINDERS = 'reminders',
  MAP = 'map',
  AI = 'ai',
  PROFILE = 'profile',
  PRODUCT_DETAILS = 'product_details'
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
