import { SiteShell } from "@/components/layout/SiteShell";
import { Skeleton } from "@/components/ui/skeleton";

export function PageSkeleton() {
  return (
    <SiteShell>
      <div
        role="status"
        className="mx-auto grid max-w-6xl gap-8 px-6 py-14 lg:grid-cols-12 lg:py-20"
        aria-busy="true"
        aria-label="Loading page"
      >
        <div className="lg:col-span-7">
          <Skeleton className="h-4 w-20" />
          <Skeleton className="mt-4 h-10 w-3/4" />
          <Skeleton className="mt-4 h-4 w-full" />
          <Skeleton className="mt-2 h-4 w-2/3" />
          <div className="mt-10 space-y-4 border border-line p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Skeleton className="h-14 w-full" />
              <Skeleton className="h-14 w-full" />
            </div>
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-10 w-28" />
          </div>
        </div>
        <div className="lg:col-span-5">
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    </SiteShell>
  );
}
