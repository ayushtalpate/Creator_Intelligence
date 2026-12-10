import { useState } from 'react';
import { cn } from '../../utils/cn';

export default function Tooltip({ content, children, position = 'top', className }) {
  const [visible, setVisible] = useState(false);

  if (!content) return children;

  const posClasses = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 -translate-y-1/2 ml-2',
  };

  return (
    <span
      className={cn('relative inline-flex items-center', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && (
        <span
          role="tooltip"
          className={cn(
            'pointer-events-none absolute z-50 px-2.5 py-1.5 rounded-lg bg-bg-elevated border border-border-strong text-[11px] font-medium text-text-primary shadow-dropdown whitespace-nowrap',
            posClasses[position] || posClasses.top
          )}
        >
          {content}
        </span>
      )}
    </span>
  );
}
