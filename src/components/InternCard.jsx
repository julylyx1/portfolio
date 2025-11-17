export default function InternCard({ item }) {
  return (
    <article className="relative pl-6 pb-8 border-l border-zinc-200 dark:border-zinc-800">
      {/* 时间线圆点 */}
      <span className="absolute -left-[7px] mt-1 w-3 h-3 rounded-full bg-zinc-400 dark:bg-zinc-600" />

      <header className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
        <div>
          <h3 className="text-base font-semibold">
            {item.role}
            {item.company && (
              <span className="text-zinc-500 dark:text-zinc-400 text-sm ml-2">
                @ {item.company}
              </span>
            )}
          </h3>

          {item.department && item.department.length > 0 && (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              {item.department}
            </p>
          )}
        </div>

        {item.period && (
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {item.period}
          </p>
        )}
      </header>

      {Array.isArray(item.highlights) && (
        <ul className="mt-3 space-y-1 text-sm text-zinc-600 dark:text-zinc-300 list-disc pl-4">
          {item.highlights.map((h, i) => (
            <li key={i}>{h}</li>
          ))}
        </ul>
      )}
    </article>
  );
}