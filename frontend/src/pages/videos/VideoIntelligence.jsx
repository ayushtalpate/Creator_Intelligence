import { useMemo, useState } from 'react';
import { GitCompare, LayoutGrid, List, Search, X } from 'lucide-react';
import { toast } from 'sonner';
import PageHeader from '../../components/layout/PageHeader';
import Button from '../../components/common/Button';
import EmptyState from '../../components/common/EmptyState';
import ErrorState from '../../components/common/ErrorState';
import { DashboardSkeleton } from '../../components/common/Skeleton';
import VideoCard from '../../components/videos/VideoCard';
import VideoTable from '../../components/videos/VideoTable';
import VideoComparison from '../../components/videos/VideoComparison';
import { useAsyncData } from '../../hooks/useAsyncData';
import { videoService } from '../../services/videoService';
import { cn } from '../../utils/cn';

export default function VideoIntelligence() {
  const { data: videos, loading, error, reload } = useAsyncData(
    () => videoService.getVideos(),
    []
  );

  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [performanceFilter, setPerformanceFilter] = useState('All');
  const [sortBy, setSortBy] = useState('views');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedIds, setSelectedIds] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const categories = useMemo(() => {
    if (!videos) return ['All'];
    return ['All', ...new Set(videos.map((v) => v.category))];
  }, [videos]);

  const filteredVideos = useMemo(() => {
    if (!videos) return [];
    return videos
      .filter((v) => {
        const matchesQuery =
          !query.trim() ||
          v.title.toLowerCase().includes(query.toLowerCase()) ||
          v.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase()));
        const matchesCategory = categoryFilter === 'All' || v.category === categoryFilter;
        const matchesPerf =
          performanceFilter === 'All' || v.performanceStatus === performanceFilter;
        return matchesQuery && matchesCategory && matchesPerf;
      })
      .sort((a, b) => {
        if (sortBy === 'likes') return b.likes - a.likes;
        if (sortBy === 'engagement') return b.engagementRate - a.engagementRate;
        if (sortBy === 'recent') return new Date(b.publishedAt) - new Date(a.publishedAt);
        return b.views - a.views;
      });
  }, [videos, query, categoryFilter, performanceFilter, sortBy]);

  const selectedVideos = useMemo(
    () => (videos || []).filter((v) => selectedIds.includes(v.id)),
    [videos, selectedIds]
  );

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 4) {
        toast.info('Select up to 4 videos for side-by-side comparison');
        return prev;
      }
      return [...prev, id];
    });
  };

  if (loading && !videos) return <DashboardSkeleton />;
  if (error) return <ErrorState message={error} onRetry={reload} />;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Video Intelligence"
        subtitle="Audit individual upload performance, retention, and metadata optimization."
        actions={
          <div className="flex items-center gap-2">
            {selectedIds.length > 0 && (
              <>
                <Button
                  size="sm"
                  icon={GitCompare}
                  disabled={selectedIds.length < 2}
                  onClick={() => setCompareOpen(true)}
                >
                  Compare ({selectedIds.length})
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  icon={X}
                  onClick={() => setSelectedIds([])}
                >
                  Clear
                </Button>
              </>
            )}
            <div className="inline-flex rounded-lg bg-bg-card border border-border-subtle p-0.5">
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode('grid')}
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  viewMode === 'grid'
                    ? 'bg-accent-primary text-white'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="List view"
                onClick={() => setViewMode('list')}
                className={cn(
                  'p-1.5 rounded-md transition-colors',
                  viewMode === 'list'
                    ? 'bg-accent-primary text-white'
                    : 'text-text-secondary hover:text-text-primary'
                )}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        }
      />

      {/* Search & Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="relative">
          <Search className="w-4 h-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search videos or tags..."
            className="w-full h-9 pl-9 pr-3 rounded-lg bg-bg-card border border-border-subtle text-xs text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent-primary"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
          className="h-9 px-3 rounded-lg bg-bg-card border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-accent-primary"
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              Category: {c}
            </option>
          ))}
        </select>

        <select
          value={performanceFilter}
          onChange={(e) => setPerformanceFilter(e.target.value)}
          aria-label="Filter by performance status"
          className="h-9 px-3 rounded-lg bg-bg-card border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-accent-primary"
        >
          {['All', 'Outperforming', 'Trending', 'Steady', 'Needs Attention'].map((s) => (
            <option key={s} value={s}>
              Performance: {s}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort videos"
          className="h-9 px-3 rounded-lg bg-bg-card border border-border-subtle text-xs text-text-primary focus:outline-none focus:border-accent-primary"
        >
          <option value="views">Sort: Most Views</option>
          <option value="likes">Sort: Most Likes</option>
          <option value="engagement">Sort: Highest Engagement</option>
          <option value="recent">Sort: Most Recent</option>
        </select>
      </div>

      {/* Video Grid / Table */}
      {filteredVideos.length === 0 ? (
        <EmptyState
          title="No videos match your filters"
          description="Clear or adjust your search query, category, or performance filter."
          actionLabel="Reset filters"
          onAction={() => {
            setQuery('');
            setCategoryFilter('All');
            setPerformanceFilter('All');
          }}
        />
      ) : viewMode === 'grid' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredVideos.map((video) => (
            <VideoCard
              key={video.id}
              video={video}
              selected={selectedIds.includes(video.id)}
              onToggleSelect={toggleSelect}
            />
          ))}
        </div>
      ) : (
        <VideoTable
          videos={filteredVideos}
          selectedIds={selectedIds}
          onToggleSelect={toggleSelect}
        />
      )}

      <VideoComparison
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        videos={selectedVideos}
      />
    </div>
  );
}
