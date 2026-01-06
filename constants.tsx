
import React from 'react';
import { 
  Youtube, Instagram, MessageSquare, Twitter, Pin as Pinterest, 
  Linkedin, Hash, Send, HelpCircle, ShoppingBag 
} from 'lucide-react';
import { Platform, KPIData, ChartDataPoint } from './types';

export const PLATFORMS: Platform[] = [
  { id: 'youtube', name: 'YouTube', color: '#FF0000', icon: 'youtube' },
  { id: 'instagram', name: 'Instagram', color: '#E1306C', icon: 'instagram' },
  { id: 'reddit', name: 'Reddit', color: '#FF4500', icon: 'message-square' },
  { id: 'x', name: 'X', color: '#000000', icon: 'twitter' },
  { id: 'pinterest', name: 'Pinterest', color: '#BD081C', icon: 'pinterest' },
  { id: 'linkedin', name: 'LinkedIn', color: '#0077B5', icon: 'linkedin' },
  { id: 'threads', name: 'Threads', color: '#FFFFFF', icon: 'hash' },
  { id: 'telegram', name: 'Telegram', color: '#0088CC', icon: 'send' },
  { id: 'quora', name: 'Quora', color: '#B92B27', icon: 'help-circle' },
  { id: 'meesho', name: 'Meesho', color: '#FF008A', icon: 'shopping-bag' },
];

export const KPI_STATS: KPIData[] = [
  { label: 'Total Reach', value: '1.2M', change: '+12.5%', trend: 'up' },
  { label: 'Conversion Rate', value: '3.4%', change: '+0.8%', trend: 'up' },
  { label: 'Engagement Index', value: '78/100', change: '-2.1%', trend: 'down' },
];

export const DASHBOARD_CHART_DATA: ChartDataPoint[] = [
  { name: 'Mon', reach: 4000, engagement: 2400, conversions: 400 },
  { name: 'Tue', reach: 3000, engagement: 1398, conversions: 210 },
  { name: 'Wed', reach: 2000, engagement: 9800, conversions: 2290 },
  { name: 'Thu', reach: 2780, engagement: 3908, conversions: 2000 },
  { name: 'Fri', reach: 1890, engagement: 4800, conversions: 2181 },
  { name: 'Sat', reach: 2390, engagement: 3800, conversions: 2500 },
  { name: 'Sun', reach: 3490, engagement: 4300, conversions: 2100 },
];

export const RADAR_DATA = [
  { subject: 'Virality', A: 120, B: 110, fullMark: 150 },
  { subject: 'Retention', A: 98, B: 130, fullMark: 150 },
  { subject: 'Sentiment', A: 86, B: 130, fullMark: 150 },
  { subject: 'Longevity', A: 99, B: 100, fullMark: 150 },
  { subject: 'Curation', A: 85, B: 90, fullMark: 150 },
  { subject: 'Discovery', A: 65, B: 85, fullMark: 150 },
];

export const PLATFORM_ICONS: Record<string, React.ReactNode> = {
  youtube: <Youtube className="w-6 h-6" />,
  instagram: <Instagram className="w-6 h-6" />,
  'message-square': <MessageSquare className="w-6 h-6" />,
  twitter: <Twitter className="w-6 h-6" />,
  pinterest: <Pinterest className="w-6 h-6" />,
  linkedin: <Linkedin className="w-6 h-6" />,
  hash: <Hash className="w-6 h-6" />,
  send: <Send className="w-6 h-6" />,
  'help-circle': <HelpCircle className="w-6 h-6" />,
  'shopping-bag': <ShoppingBag className="w-6 h-6" />,
};
