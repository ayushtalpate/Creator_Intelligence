import { createContext, useContext, useState } from 'react';
import {
  DEMO_CHANNELS,
  DEMO_NOTIFICATIONS,
  DEMO_RECENT_ACTIVITY,
} from '../data/channelDemo';
import {
  DEMO_COMPETITORS,
  DEMO_CONTENT_IDEAS,
  DEMO_RECOMMENDATIONS,
  DEMO_REPORTS,
  DEMO_STRATEGY_ROADMAP,
} from '../data/recommendationsDemo';

const DemoContext = createContext(null);

export function DemoProvider({ children }) {
  const [dateRange, setDateRange] = useState('30d');
  const [globalSearch, setGlobalSearch] = useState('');
  const [channels, setChannels] = useState(DEMO_CHANNELS);
  const [activeChannelId, setActiveChannelId] = useState(DEMO_CHANNELS[0].id);
  const [notifications, setNotifications] = useState(DEMO_NOTIFICATIONS);
  const [activities, setActivities] = useState(DEMO_RECENT_ACTIVITY);
  const [recommendations, setRecommendations] = useState(DEMO_RECOMMENDATIONS);
  const [contentIdeas, setContentIdeas] = useState(DEMO_CONTENT_IDEAS);
  const [competitors, setCompetitors] = useState(DEMO_COMPETITORS);
  const [reports, setReports] = useState(DEMO_REPORTS);
  const [roadmap, setRoadmap] = useState(DEMO_STRATEGY_ROADMAP);

  const activeChannel =
    channels.find((c) => c.id === activeChannelId) || channels[0] || null;

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })));
  };

  const markNotificationRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  };

  const toggleSaveRecommendation = (id) => {
    setRecommendations((prev) =>
      prev.map((rec) => (rec.id === id ? { ...rec, saved: !rec.saved } : rec))
    );
  };

  const addActivity = (item) => {
    setActivities((prev) => [
      {
        id: `act_${Date.now()}`,
        timestamp: new Date().toISOString(),
        ...item,
      },
      ...prev,
    ]);
  };

  return (
    <DemoContext.Provider
      value={{
        dateRange,
        setDateRange,
        globalSearch,
        setGlobalSearch,
        channels,
        setChannels,
        activeChannel,
        activeChannelId,
        setActiveChannelId,
        notifications,
        markAllNotificationsRead,
        markNotificationRead,
        activities,
        addActivity,
        recommendations,
        setRecommendations,
        toggleSaveRecommendation,
        contentIdeas,
        setContentIdeas,
        competitors,
        setCompetitors,
        reports,
        setReports,
        roadmap,
        setRoadmap,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo() {
  const ctx = useContext(DemoContext);
  if (!ctx) throw new Error('useDemo must be used within DemoProvider');
  return ctx;
}
