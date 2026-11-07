import { useEffect, useState } from "react";
import { errorMessage, fetchReports } from "../../services/adminApi";
import { formatDate } from "./adminUi";

const formatAmount = (value) =>
  new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(Number(value) || 0);

const ReportCard = ({ title, report, tone }) => (
  <article className={`rounded-2xl border border-white/10 border-t-4 bg-white/[0.06] p-5 ${tone}`}>
    <h2 className="text-sm text-white/65">{title}</h2>
    <p className="mt-2 text-3xl font-bold">{formatAmount(report.totalAmount)}</p>
    <p className="mt-2 text-sm text-white/55">{report.count} records</p>
  </article>
);

export default function AdminReports() {
  const [reports, setReports] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    fetchReports()
      .then((data) => {
        if (active) setReports(data);
      })
      .catch((requestError) => {
        if (active) setError(errorMessage(requestError, "Could not load financial reports."));
      });
    return () => { active = false; };
  }, []);

  return (
    <div className="mx-auto max-w-6xl">
      <h1 className="text-3xl font-bold">Financial reports</h1>
      <p className="mt-1 text-white/65">System-wide aggregate figures; no individual transactions are displayed.</p>

      {error && <div role="alert" className="mt-5 rounded-lg bg-red-500/15 p-4 text-red-200">{error}</div>}
      {!reports && !error && <p className="mt-6 text-white/60" role="status">Loading report data…</p>}
      {reports && (
        <>
          <p className="mt-5 text-xs text-white/45">Generated {formatDate(reports.generatedAt)}</p>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <ReportCard title="Total income" report={reports.incomes} tone="border-t-emerald-400" />
            <ReportCard title="Total expenses" report={reports.expenses} tone="border-t-blue-400" />
            <ReportCard title="Total budgets" report={reports.budgets} tone="border-t-[#c9a84c]" />
          </div>
          <section className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5">
            <h2 className="font-semibold text-[#e8d08a]">Report availability</h2>
            <p className="mt-2 text-sm leading-6 text-white/60">
              The current reports endpoint returns aggregate totals and record counts only. Monthly trends,
              category distributions, and user-registration time series are not exposed by the backend yet,
              so they are not charted here.
            </p>
          </section>
        </>
      )}
    </div>
  );
}
