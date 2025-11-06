export default function ProjectCard({ p }) {
  return (
    <article className="rounded-2xl border p-5 hover:shadow-md transition">
      {p.cover ? <img src={p.cover} alt="" className="rounded-xl mb-4" /> : null}
      <h3 className="text-xl font-semibold">{p.title}</h3>
      <p className="text-gray-600 mt-2">{p.summary}</p>
      <div className="flex flex-wrap gap-2 mt-3">
        {p.tech?.map((t) => (
          <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded">{t}</span>
        ))}
      </div>
      <div className="mt-4 flex gap-4 text-sm">
        {p.links?.demo && <a className="underline" href={p.links.demo}>Live Demo</a>}
        {p.links?.repo && <a className="underline" href={p.links.repo}>Repository</a>}
      </div>
    </article>
  );
}