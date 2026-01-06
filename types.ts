
export interface Platform {
  id: string;
  name: string;
  color: string;
  icon: string;
}

export interface LinkedPlatform {
  id: string;
  platformId: string;
  username: string;
  region: string;
  category: string;
  linkedAt: Date;
}

export interface KPIData {
  label: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
}

export interface ChartDataPoint {
  name: string;
  reach: number;
  engagement: number;
  conversions: number;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  hasChart?: boolean;
}
