// Holds the space of something that is still loading.
const Skeleton = ({ className = '' }) => <div aria-hidden="true" className={`animate-pulse rounded-tile bg-wash ${className}`} />;

export const Skeletons = ({ count, className }) =>
  Array.from({ length: count }, (_, i) => <Skeleton key={i} className={className} />);

// Lines of text, the last one shorter.
export const TextSkeleton = ({ lines = 3, className = 'h-5' }) => (
  <div className="space-y-3">
    {Array.from({ length: lines }, (_, i) => (
      <Skeleton key={i} className={`!rounded-full ${className} ${i === lines - 1 && lines > 1 ? 'w-3/5' : 'w-full'}`} />
    ))}
  </div>
);

export const RowSkeleton = ({ className }) => (
  <div className="flex gap-2 overflow-hidden"><Skeletons count={6} className={`flex-shrink-0 ${className}`} /></div>
);

export const MosaicSkeleton = ({ count = 10 }) => (
  <div className="mosaic"><Skeletons count={count} className="aspect-[3/4] min-h-full" /></div>
);

// A product page before the product is known: photo, name, price and button in their places.
export const ProductSkeleton = () => (
  <div className="shell grid min-h-screen content-start gap-x-12 gap-y-4 lg:grid-cols-2 xl:gap-x-20">
    <Skeleton className="aspect-[4/5] max-h-[54svh] w-full lg:max-h-[84svh]" />
    <div className="space-y-6 lg:self-center">
      <Skeleton className="h-6 w-40 !rounded-full" />
      <Skeleton className="h-28 max-w-md" />
      <TextSkeleton />
      <Skeleton className="h-10 w-44" />
      <Skeleton className="h-[3.75rem] max-w-sm !rounded-full" />
    </div>
  </div>
);

export const ArticleSkeleton = () => (
  <div className="shell min-h-screen pt-4">
    <div className="mx-auto max-w-6xl space-y-8">
      <Skeleton className="h-40 max-w-4xl sm:h-52" />
      <Skeleton className="h-10 w-56 !rounded-full" />
      <Skeleton className="aspect-[4/3] w-full sm:aspect-[2/1]" />
    </div>
    <div className="mx-auto mt-10 max-w-[42rem]"><TextSkeleton lines={6} /></div>
  </div>
);

export default Skeleton;
