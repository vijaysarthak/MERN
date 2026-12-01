export default function StatCard({ label, value, change, accent }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">{value}</h2>
        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${accent}`}>
          {change}
        </span>
      </div>
    </article>
  );
}
