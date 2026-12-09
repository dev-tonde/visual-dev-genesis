import { Skeleton } from '@/components/ui/skeleton';

const CertificationsSkeleton = () => (
  <div data-client-only className="mx-auto max-w-6xl">
    <p role="status" className="mb-4 text-center text-sm text-muted-foreground">
      Loading credentials…
    </p>
    <div aria-hidden="true" className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }, (_, index) => (
        <div key={index} className="space-y-4 rounded-lg border bg-card p-6">
          <Skeleton className="size-10" />
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      ))}
    </div>
  </div>
);

export default CertificationsSkeleton;
