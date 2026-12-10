import { cn } from '../../utils/cn';

export default function Card({ children, className, hover = false, padding = 'p-5', ...props }) {
  return (
    <div
      className={cn(
        'rounded-xl bg-bg-card border border-border-subtle shadow-card transition-colors duration-150',
        hover && 'hover:bg-bg-card-hover hover:border-border-strong',
        padding,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
