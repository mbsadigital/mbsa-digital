export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="min-h-[65vh] w-full flex flex-col items-center justify-center gap-4 bg-white dark:bg-[#0B1220] text-slate-700 dark:text-slate-200 px-4"
    >
      <div className="relative w-12 h-12">
        <span className="absolute inset-0 rounded-full border-4 border-slate-200 dark:border-white/10" />
        <span className="absolute inset-0 rounded-full border-4 border-t-[#2563EB] border-r-[#14B8A6] border-b-transparent border-l-transparent animate-spin" />
      </div>
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500 dark:text-slate-400">
        Loading MBSA Digital...
      </p>
    </div>
  );
}
