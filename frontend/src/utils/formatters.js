export function formatNumber(num) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) return 'Unavailable';
  const n = Number(num);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2).replace(/\.00$/, '')}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1).replace(/\.0$/, '')}K`;
  return n.toLocaleString('en-US');
}

export function formatExactNumber(num) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) return 'Unavailable';
  return Number(num).toLocaleString('en-US');
}

export function formatPercent(num, digits = 1) {
  if (num === null || num === undefined || Number.isNaN(Number(num))) return 'Unavailable';
  return `${Number(num).toFixed(digits)}%`;
}

export function formatDuration(seconds) {
  if (seconds === null || seconds === undefined || Number.isNaN(Number(seconds))) return 'Unavailable';
  const total = Math.max(0, Math.round(Number(seconds)));
  const hrs = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
}

export function formatWatchHours(hours) {
  if (hours === null || hours === undefined || Number.isNaN(Number(hours))) return 'Unavailable';
  return `${formatNumber(hours)} hrs`;
}

export function formatDate(dateStr) {
  if (!dateStr) return 'Unavailable';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatRelativeTime(dateStr) {
  if (!dateStr) return 'Unavailable';
  const date = new Date(dateStr);
  const diffMs = Date.now() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 30) return `${diffDays}d ago`;
  return formatDate(dateStr);
}
