import { Sparkles } from 'lucide-react';
import { cn } from '../../utils/cn';

export default function BrandLogo({ collapsed = false, showTagline = true, className }) {
  return (
    <div className={cn('flex items-center gap-2.5 min-w-0', className)}>
      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary flex items-center justify-center text-white shrink-0 shadow-sm">
        <Sparkles className="w-4 h-4" />
      </div>
      {!collapsed && (
        <div className="min-w-0 leading-tight">
          <div className="text-sm font-semibold tracking-tight text-text-primary truncate">
            CreatorPulse
          </div>
          {showTagline && (
            <div className="text-[11px] text-text-secondary truncate">
              Creator Intelligence
            </div>
          )}
        </div>
      )}
    </div>
  );
}
