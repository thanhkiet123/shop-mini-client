interface ProductSkeletonProps {
  count?: number;
}

export default function ProductSkeleton({ count = 4 }: ProductSkeletonProps) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="flex animate-pulse flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111827]"
        >
          <div className="h-52 w-full bg-slate-800/80" />
          <div className="flex flex-1 flex-col gap-3 p-4">
            <div className="h-3 w-20 rounded bg-slate-800" />
            <div className="h-5 w-4/5 rounded bg-slate-700/80" />
            <div className="h-3.5 w-full rounded bg-slate-800/80" />
            <div className="mt-auto h-5 w-28 rounded bg-slate-700/80" />
            <div className="mt-1 h-10 w-full rounded-xl bg-slate-800" />
          </div>
        </div>
      ))}
    </div>
  );
}
