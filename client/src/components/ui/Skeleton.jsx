// Holds the space of something that is still loading.
const Skeleton = ({ className = '' }) => <div aria-hidden="true" className={`animate-pulse rounded-tile bg-wash ${className}`} />;

export const Skeletons = ({ count, className }) =>
  Array.from({ length: count }, (_, i) => <Skeleton key={i} className={className} />);

export default Skeleton;
