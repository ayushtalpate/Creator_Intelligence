export const KPI_BY_RANGE = {
  '7d': {
    totalViews: { value: 184200, change: 14.8, previous: 160450, sparkline: [21, 24, 22, 27, 29, 31, 30] },
    subscribers: { value: 148400, netGain: 2840, change: 11.2, previous: 145560, sparkline: [320, 380, 350, 410, 440, 460, 480] },
    totalVideos: { value: 164, change: 2.5, previous: 160, newUploads: 2, sparkline: [160, 160, 161, 162, 162, 163, 164] },
    engagementRate: { value: 6.8, change: 0.9, previous: 5.9, sparkline: [5.8, 6.1, 6.0, 6.4, 6.7, 6.9, 6.8] },
  },
  '30d': {
    totalViews: { value: 742900, change: 18.4, previous: 627450, sparkline: [18, 22, 21, 25, 28, 26, 32, 35] },
    subscribers: { value: 148400, netGain: 9640, change: 15.6, previous: 138760, sparkline: [210, 260, 290, 310, 340, 390, 420, 460] },
    totalVideos: { value: 164, change: 4.5, previous: 157, newUploads: 7, sparkline: [157, 158, 159, 160, 161, 162, 163, 164] },
    engagementRate: { value: 6.4, change: 0.7, previous: 5.7, sparkline: [5.6, 5.8, 5.9, 6.1, 6.2, 6.3, 6.5, 6.4] },
  },
  '90d': {
    totalViews: { value: 2140500, change: 22.1, previous: 1753000, sparkline: [45, 52, 58, 61, 68, 72, 79, 86] },
    subscribers: { value: 148400, netGain: 24300, change: 19.4, previous: 124100, sparkline: [180, 210, 240, 265, 290, 330, 370, 415] },
    totalVideos: { value: 164, change: 11.6, previous: 147, newUploads: 17, sparkline: [147, 149, 152, 154, 157, 159, 162, 164] },
    engagementRate: { value: 6.2, change: 0.5, previous: 5.7, sparkline: [5.5, 5.7, 5.8, 5.9, 6.0, 6.1, 6.2, 6.2] },
  },
  '1y': {
    totalViews: { value: 6420800, change: 41.3, previous: 4544100, sparkline: [28, 35, 42, 48, 55, 63, 72, 85] },
    subscribers: { value: 148400, netGain: 68200, change: 85.0, previous: 80200, sparkline: [80, 88, 96, 105, 116, 127, 138, 148] },
    totalVideos: { value: 164, change: 38.9, previous: 118, newUploads: 46, sparkline: [118, 124, 130, 137, 144, 151, 158, 164] },
    engagementRate: { value: 6.1, change: 0.8, previous: 5.3, sparkline: [5.2, 5.4, 5.5, 5.7, 5.8, 5.9, 6.0, 6.1] },
  },
};

export const PERFORMANCE_SERIES = {
  '7d': [
    { date: 'Nov 28', views: 21400, prevViews: 18900, subscribers: 320, watchTimeHrs: 1820, engagement: 6.2 },
    { date: 'Nov 29', views: 24800, prevViews: 20100, subscribers: 380, watchTimeHrs: 2110, engagement: 6.5 },
    { date: 'Nov 30', views: 22900, prevViews: 21400, subscribers: 350, watchTimeHrs: 1940, engagement: 6.4 },
    { date: 'Dec 01', views: 28600, prevViews: 22800, subscribers: 440, watchTimeHrs: 2490, engagement: 7.1 },
    { date: 'Dec 02', views: 29400, prevViews: 24100, subscribers: 465, watchTimeHrs: 2560, engagement: 7.2 },
    { date: 'Dec 03', views: 30100, prevViews: 26400, subscribers: 470, watchTimeHrs: 2630, engagement: 6.9 },
    { date: 'Dec 04', views: 27000, prevViews: 26750, subscribers: 415, watchTimeHrs: 2350, engagement: 6.8 },
  ],
  '30d': [
    { date: 'Nov 06', views: 18400, prevViews: 15200, subscribers: 240, watchTimeHrs: 1560, engagement: 5.8 },
    { date: 'Nov 10', views: 21200, prevViews: 17100, subscribers: 295, watchTimeHrs: 1810, engagement: 6.0 },
    { date: 'Nov 14', views: 20600, prevViews: 18400, subscribers: 280, watchTimeHrs: 1750, engagement: 5.9 },
    { date: 'Nov 18', views: 24900, prevViews: 19600, subscribers: 350, watchTimeHrs: 2120, engagement: 6.3 },
    { date: 'Nov 22', views: 27800, prevViews: 21200, subscribers: 410, watchTimeHrs: 2410, engagement: 6.6 },
    { date: 'Nov 26', views: 26100, prevViews: 22000, subscribers: 375, watchTimeHrs: 2280, engagement: 6.4 },
    { date: 'Nov 30', views: 29400, prevViews: 23500, subscribers: 445, watchTimeHrs: 2590, engagement: 6.9 },
    { date: 'Dec 04', views: 32800, prevViews: 24800, subscribers: 495, watchTimeHrs: 2890, engagement: 7.1 },
  ],
  '90d': [
    { date: 'Sep 12', views: 142000, prevViews: 118000, subscribers: 1820, watchTimeHrs: 12100, engagement: 5.7 },
    { date: 'Sep 26', views: 158000, prevViews: 126000, subscribers: 2050, watchTimeHrs: 13400, engagement: 5.9 },
    { date: 'Oct 10', views: 174000, prevViews: 141000, subscribers: 2310, watchTimeHrs: 14900, engagement: 6.0 },
    { date: 'Oct 24', views: 189000, prevViews: 152000, subscribers: 2540, watchTimeHrs: 16200, engagement: 6.1 },
    { date: 'Nov 07', views: 212000, prevViews: 169000, subscribers: 2890, watchTimeHrs: 18400, engagement: 6.3 },
    { date: 'Nov 21', views: 238000, prevViews: 184000, subscribers: 3240, watchTimeHrs: 20700, engagement: 6.5 },
    { date: 'Dec 04', views: 261000, prevViews: 199000, subscribers: 3610, watchTimeHrs: 22900, engagement: 6.8 },
  ],
  '1y': [
    { date: 'Jan', views: 340000, prevViews: 240000, subscribers: 3800, watchTimeHrs: 28900, engagement: 5.3 },
    { date: 'Feb', views: 368000, prevViews: 265000, subscribers: 4100, watchTimeHrs: 31200, engagement: 5.4 },
    { date: 'Mar', views: 412000, prevViews: 298000, subscribers: 4650, watchTimeHrs: 35100, engagement: 5.6 },
    { date: 'Apr', views: 438000, prevViews: 320000, subscribers: 4920, watchTimeHrs: 37400, engagement: 5.7 },
    { date: 'May', views: 479000, prevViews: 345000, subscribers: 5310, watchTimeHrs: 41000, engagement: 5.8 },
    { date: 'Jun', views: 514000, prevViews: 372000, subscribers: 5680, watchTimeHrs: 44100, engagement: 5.9 },
    { date: 'Jul', views: 542000, prevViews: 391000, subscribers: 5940, watchTimeHrs: 46800, engagement: 6.0 },
    { date: 'Aug', views: 589000, prevViews: 415000, subscribers: 6420, watchTimeHrs: 51200, engagement: 6.1 },
    { date: 'Sep', views: 618000, prevViews: 438000, subscribers: 6780, watchTimeHrs: 53900, engagement: 6.2 },
    { date: 'Oct', views: 664000, prevViews: 462000, subscribers: 7210, watchTimeHrs: 58100, engagement: 6.4 },
    { date: 'Nov', views: 712000, prevViews: 488000, subscribers: 7890, watchTimeHrs: 62400, engagement: 6.6 },
    { date: 'Dec', views: 744800, prevViews: 510100, subscribers: 8490, watchTimeHrs: 65900, engagement: 6.8 },
  ],
};

export const CHANNEL_ANALYTICS_SUMMARY = {
  '7d': {
    views: 184200,
    viewsChange: 14.8,
    watchTimeHours: 15900,
    watchTimeChange: 16.2,
    subscribersGained: 3120,
    subscribersLost: 280,
    likes: 10940,
    comments: 1580,
    shares: 840,
    avgViewDurationSec: 518,
    avgPercentageViewed: 54.6,
  },
  '30d': {
    views: 742900,
    viewsChange: 18.4,
    watchTimeHours: 64800,
    watchTimeChange: 19.7,
    subscribersGained: 10820,
    subscribersLost: 1180,
    likes: 41280,
    comments: 6260,
    shares: 3410,
    avgViewDurationSec: 504,
    avgPercentageViewed: 52.8,
  },
  '90d': {
    views: 2140500,
    viewsChange: 22.1,
    watchTimeHours: 188400,
    watchTimeChange: 24.0,
    subscribersGained: 27900,
    subscribersLost: 3600,
    likes: 116400,
    comments: 16310,
    shares: 9280,
    avgViewDurationSec: 492,
    avgPercentageViewed: 51.4,
  },
  '1y': {
    views: 6420800,
    viewsChange: 41.3,
    watchTimeHours: 556000,
    watchTimeChange: 43.8,
    subscribersGained: 78600,
    subscribersLost: 10400,
    likes: 342900,
    comments: 48720,
    shares: 27650,
    avgViewDurationSec: 486,
    avgPercentageViewed: 50.9,
  },
};

export const SUBSCRIBER_FLOW_SERIES = [
  { period: 'Wk 1', gained: 2180, lost: 240, net: 1940 },
  { period: 'Wk 2', gained: 2490, lost: 290, net: 2200 },
  { period: 'Wk 3', gained: 2810, lost: 310, net: 2500 },
  { period: 'Wk 4', gained: 3340, lost: 340, net: 3000 },
];

export const TRAFFIC_SOURCES = [
  { source: 'YouTube Search', percentage: 41.2, views: 306075, color: '#8B5CF6' },
  { source: 'Browse Features', percentage: 26.8, views: 199097, color: '#6366F1' },
  { source: 'Suggested Videos', percentage: 18.4, views: 136694, color: '#22C55E' },
  { source: 'External (GitHub / Blogs)', percentage: 8.9, views: 66118, color: '#F59E0B' },
  { source: 'Channel Pages & Direct', percentage: 4.7, views: 34916, color: '#94A3B8' },
];

export const CATEGORY_PERFORMANCE = [
  { category: 'Java & Spring Boot', videos: 42, avgViews: 68400, engagementRate: 7.4, avgRetention: 56.2 },
  { category: 'System Design', videos: 24, avgViews: 74200, engagementRate: 7.1, avgRetention: 54.8 },
  { category: 'React & Frontend', videos: 38, avgViews: 49100, engagementRate: 6.2, avgRetention: 51.0 },
  { category: 'AI Engineering', videos: 21, avgViews: 81500, engagementRate: 7.8, avgRetention: 57.5 },
  { category: 'DevOps & Docker', videos: 22, avgViews: 41800, engagementRate: 5.9, avgRetention: 49.3 },
  { category: 'Tech Career & Reviews', videos: 17, avgViews: 32400, engagementRate: 4.8, avgRetention: 44.1 },
];

export const DASHBOARD_INSIGHTS = [
  {
    id: 'ins_1',
    category: 'Content Format Signal',
    tone: 'positive',
    headline: 'Your educational backend tutorials are receiving 1.6x stronger engagement than general tech commentary.',
    explanation: 'Videos combining production architecture diagrams with live Spring Boot / FastAPI implementation retain 56% of viewers past minute 8.',
    suggestedAction: 'Prioritize practical end-to-end build tutorials over news roundups this month.',
    actionRoute: '/recommendations',
    actionLabel: 'View AI Topics',
  },
  {
    id: 'ins_2',
    category: 'Audience Retention',
    tone: 'warning',
    headline: 'Intros longer than 75 seconds drop early retention by 9.4% on React deep-dives.',
    explanation: 'Viewers coming from YouTube Search expect to see the working demo or architecture outcome within the first 35 seconds.',
    suggestedAction: 'Lead with the final architecture result before setup steps.',
    actionRoute: '/videos',
    actionLabel: 'Inspect Videos',
  },
];
