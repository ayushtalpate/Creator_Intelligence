import {
  LayoutDashboard,
  LineChart,
  Video,
  Users,
  Swords,
  Sparkles,
  Lightbulb,
  Compass,
  FileBarChart,
  Radio,
  Settings,
  HelpCircle,
} from 'lucide-react';

export const SIDEBAR_SECTIONS = [
  {
    title: 'OVERVIEW',
    items: [
      { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    title: 'ANALYTICS',
    items: [
      { label: 'Channel Analytics', path: '/analytics', icon: LineChart },
      { label: 'Video Intelligence', path: '/videos', icon: Video },
      { label: 'Audience Intelligence', path: '/audience', icon: Users },
      { label: 'Competitor Analysis', path: '/competitors', icon: Swords },
    ],
  },
  {
    title: 'AI STUDIO',
    items: [
      { label: 'AI Recommendations', path: '/recommendations', icon: Sparkles, badge: 'AI' },
      { label: 'Content Ideas', path: '/content-ideas', icon: Lightbulb },
      { label: 'Content Strategy', path: '/strategy', icon: Compass },
    ],
  },
  {
    title: 'MANAGEMENT',
    items: [
      { label: 'Reports', path: '/reports', icon: FileBarChart },
      { label: 'Connected Channels', path: '/channels', icon: Radio },
    ],
  },
  {
    title: 'SETTINGS',
    items: [
      { label: 'Settings', path: '/settings', icon: Settings },
      { label: 'Help & Support', path: '/help', icon: HelpCircle },
    ],
  },
];

export const ROUTE_META = {
  '/dashboard': { title: 'Dashboard', breadcrumb: ['Overview', 'Dashboard'] },
  '/analytics': { title: 'Channel Analytics', breadcrumb: ['Analytics', 'Channel Analytics'] },
  '/videos': { title: 'Video Intelligence', breadcrumb: ['Analytics', 'Video Intelligence'] },
  '/audience': { title: 'Audience Intelligence', breadcrumb: ['Analytics', 'Audience Intelligence'] },
  '/competitors': { title: 'Competitor Analysis', breadcrumb: ['Analytics', 'Competitor Analysis'] },
  '/recommendations': { title: 'AI Recommendations', breadcrumb: ['AI Studio', 'AI Recommendations'] },
  '/content-ideas': { title: 'Content Ideas Studio', breadcrumb: ['AI Studio', 'Content Ideas'] },
  '/strategy': { title: 'Content Strategy', breadcrumb: ['AI Studio', 'Content Strategy'] },
  '/reports': { title: 'Reports', breadcrumb: ['Management', 'Reports'] },
  '/channels': { title: 'Connected Channels', breadcrumb: ['Management', 'Connected Channels'] },
  '/settings': { title: 'Settings', breadcrumb: ['Settings', 'Preferences'] },
  '/help': { title: 'Help & Support', breadcrumb: ['Settings', 'Help & Support'] },
};

export const DATE_RANGES = [
  { value: '7d', label: 'Last 7 days' },
  { value: '30d', label: 'Last 30 days' },
  { value: '90d', label: 'Last 90 days' },
  { value: '1y', label: 'Last 1 year' },
];
