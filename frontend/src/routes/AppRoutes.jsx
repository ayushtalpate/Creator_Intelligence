import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppLayout from '../components/layout/AppLayout';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { useAuth } from '../context/AuthContext';

const Login = lazy(() => import('../pages/auth/Login'));
const Register = lazy(() => import('../pages/auth/Register'));
const ForgotPassword = lazy(() => import('../pages/auth/ForgotPassword'));
const ResetPassword = lazy(() => import('../pages/auth/ResetPassword'));
const Onboarding = lazy(() => import('../pages/auth/Onboarding'));

const Dashboard = lazy(() => import('../pages/dashboard/Dashboard'));
const ChannelAnalytics = lazy(() => import('../pages/analytics/ChannelAnalytics'));
const VideoIntelligence = lazy(() => import('../pages/videos/VideoIntelligence'));
const VideoDetails = lazy(() => import('../pages/videos/VideoDetails'));
const AudienceIntelligence = lazy(() => import('../pages/audience/AudienceIntelligence'));
const CompetitorAnalysis = lazy(() => import('../pages/competitors/CompetitorAnalysis'));
const Recommendations = lazy(() => import('../pages/recommendations/Recommendations'));
const ContentIdeas = lazy(() => import('../pages/content/ContentIdeas'));
const ContentStrategy = lazy(() => import('../pages/content/ContentStrategy'));
const Reports = lazy(() => import('../pages/reports/Reports'));
const ConnectedChannels = lazy(() => import('../pages/channels/ConnectedChannels'));
const Settings = lazy(() => import('../pages/settings/Settings'));
const Help = lazy(() => import('../pages/help/Help'));

function RouteLoader() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="flex items-center gap-2.5 text-sm text-text-secondary">
        <LoadingSpinner size="md" className="text-accent-primary" />
        <span>Loading CreatorPulse...</span>
      </div>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<RouteLoader />}>
      <Routes>
        {/* Public Auth Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* Onboarding */}
        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          }
        />

        {/* Authenticated App Shell */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/analytics" element={<ChannelAnalytics />} />
          <Route path="/videos" element={<VideoIntelligence />} />
          <Route path="/videos/:id" element={<VideoDetails />} />
          <Route path="/audience" element={<AudienceIntelligence />} />
          <Route path="/competitors" element={<CompetitorAnalysis />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/content-ideas" element={<ContentIdeas />} />
          <Route path="/strategy" element={<ContentStrategy />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/channels" element={<ConnectedChannels />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/help" element={<Help />} />
        </Route>

        {/* Default & Fallback */}
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </Suspense>
  );
}
