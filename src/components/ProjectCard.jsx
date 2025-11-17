export default function ProjectCard({ p }) {
  return (
    <article className="rounded-2xl border p-5 hover:shadow-md transition dark:border-zinc-800 dark:bg-zinc-900">
      {p.cover ? (
        <img
          src={p.cover}
          alt=""
          loading="lazy"
          className="rounded-xl mb-4"
        />
      ) : null}

      <h3 className="text-xl font-semibold">{p.title || "未命名项目"}</h3>

      {/* 开发周期 */}
      {p.duration && (
        <div className="inline-block mt-1 mb-2 text-xs px-2 py-1 rounded bg-zinc-50 dark:bg-zinc-800 dark:text-zinc-100 border dark:border-zinc-700">
          🕓 {p.duration}
        </div>
      )}

      {p.summary && (
        <p className="text-zinc-600 dark:text-zinc-300 mt-2">{p.summary}</p>
      )}

      {Array.isArray(p.tech) && p.tech.length > 0 && (
        <div className="flex flex-wrap gap-2 mt-3">
          {p.tech.map((t) => (
            <span
              key={t}
              className="text-xs px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 dark:text-zinc-100 transition-colors"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex gap-4 text-sm">
        {p.links?.demo && (
          <a className="underline" href={p.links.demo}>
            Live Demo
          </a>
        )}
        {p.links?.repo && (
          <a className="underline" href={p.links.repo}>
            Repository
          </a>
        )}
      </div>
    </article>
  );
}