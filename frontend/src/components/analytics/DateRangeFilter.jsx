import { DATE_RANGES } from '../../constants/navigation';
import { cn } from '../../utils/cn';

export default function DateRangeFilter({ value, onChange, className }) {
  return (
    <div
      className={cn(
        'inline-flex items-center rounded-lg bg-bg-secondary p-0.5 border border-border-subtle',
        className
      )}
      role="group"
      aria-label="Date range selector"
    >
      {DATE_RANGES.map((item) => {
        const active = value === item.value;
        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={cn(
              'px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap',
              active
                ? 'bg-accent-primary text-white shadow-sm'
                : 'text-text-secondary hover:text-text-primary'
            )}
          >
            {item.value === '1y' ? '1 year' : item.value.replace('d', ' days')}
          </button>
        );
      })}
    </div>
  );
}
