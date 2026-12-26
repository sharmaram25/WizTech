const Badge = ({ children, className = '' }) => (
  <span className={`inline-flex items-center rounded-full bg-ink px-2 py-0.5 text-xs font-bold text-room ${className}`}>{children}</span>
);

export default Badge;
