export default function AdminUnavailable({ title, description, endpoint }) {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-3xl font-bold">{title}</h1>
      <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.06] p-6">
        <h2 className="font-semibold text-[#e8d08a]">Not available from the current backend</h2>
        <p className="mt-2 text-sm leading-6 text-white/65">{description}</p>
        {endpoint && (
          <p className="mt-3 text-sm text-white/50">
            An authenticated admin endpoint is needed before this section can load real data: <code>{endpoint}</code>
          </p>
        )}
        <p className="mt-3 text-xs text-white/40">No placeholder records or fabricated activity are shown.</p>
      </section>
    </div>
  );
}
