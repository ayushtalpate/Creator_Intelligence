export function makeVideoThumbnail({ badge, title, accent = '#8B5CF6', bg = '#11141C' }) {
  const safeTitle = String(title || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const words = safeTitle.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + ' ' + word).trim().length > 22 && lines.length < 2) {
      lines.push(current.trim());
      current = word;
    } else {
      current += ' ' + word;
    }
  }
  if (current.trim()) lines.push(current.trim());

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360">
    <defs>
      <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bg}"/>
        <stop offset="100%" stop-color="#0B0D12"/>
      </linearGradient>
      <radialGradient id="glow" cx="85%" cy="20%" r="60%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="640" height="360" fill="url(#g)"/>
    <rect width="640" height="360" fill="url(#glow)"/>
    <g opacity="0.14" stroke="#94A3B8" stroke-width="1">
      <line x1="0" y1="90" x2="640" y2="90"/>
      <line x1="0" y1="180" x2="640" y2="180"/>
      <line x1="0" y1="270" x2="640" y2="270"/>
      <line x1="160" y1="0" x2="160" y2="360"/>
      <line x1="320" y1="0" x2="320" y2="360"/>
      <line x1="480" y1="0" x2="480" y2="360"/>
    </g>
    <rect x="36" y="34" rx="8" ry="8" width="${Math.max(96, badge.length * 11 + 28)}" height="32" fill="${accent}" fill-opacity="0.22" stroke="${accent}" stroke-opacity="0.6"/>
    <text x="50" y="55" font-family="Inter, system-ui, sans-serif" font-size="14" font-weight="600" fill="#F8FAFC">${badge}</text>
    ${lines
      .map(
        (line, idx) =>
          `<text x="36" y="${175 + idx * 46}" font-family="Inter, system-ui, sans-serif" font-size="34" font-weight="700" fill="#F8FAFC">${line}</text>`
      )
      .join('')}
    <rect x="36" y="298" width="120" height="6" rx="3" fill="${accent}"/>
    <text x="515" y="324" font-family="Inter, system-ui, sans-serif" font-size="14" font-weight="500" fill="#94A3B8">CodeWithAlex</text>
  </svg>`;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}
