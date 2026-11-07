import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchStats, fetchReports, errorMessage } from "../../services/adminApi";
import { RoleBadge, StatusBadge, formatDate } from "./adminUi";

const formatAmount = (value) =>
  new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 }).format(Number(value) || 0);

const StatCard = ({ label, value, accent = "#c9a84c" }) => (
  <div
    className="p-5 rounded-2xl bg-white/10 backdrop-blur-lg border-l-4"
    style={{ borderColor: accent }}
  >
    <div className="text-sm text-white/70">{label}</div>
    <div className="mt-1 text-3xl font-bold text-white">{value}</div>
  </div>
);

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [reports, setReports] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    Promise.all([fetchStats(), fetchReports()])
      .then(([statsData, reportData]) => {
        if (!cancelled) {
          setStats(statsData);
          setReports(reportData);
        }
      })
      .catch((err) => {
        if (!cancelled) setError(errorMessage(err, "Could not load statistics"));
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="max-w-6xl">
      <h1 className="text-3xl font-bold" style={{ fontFamily: "Times New Roman" }}>
        Admin overview
      </h1>
      <p className="mt-1 text-white/70">Users and activity across the whole platform.</p>

      {error && (
        <div className="mt-6 p-4 rounded-lg bg-red-500/20 text-red-200" role="alert">
          {error}
        </div>
      )}

      {(!stats || !reports) && !error && (
        <div className="mt-6 text-white/70" role="status">Loading dashboard data…</div>
      )}

      {stats && reports && (
        <>
          <h2 className="mt-8 mb-3 text-lg font-semibold text-[#c9a84c]">Users</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard label="Total users" value={stats.users.total} />
            <StatCard label="Active users" value={stats.users.total - stats.users.blocked} accent="#34d399" />
            <StatCard label="Admins" value={stats.users.admins} accent="#4f8ef7" />
            <StatCard label="New this month" value={stats.users.newThisMonth} accent="#f0c060" />
          </div>

          <div className="mt-8 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#c9a84c]">Aggregated financial totals</h2>
            <Link to="/admin/reports" className="text-sm text-[#7fb0ff] hover:underline">
              View reports →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard
              label={`Income · ${reports.incomes.count} records`}
              value={formatAmount(reports.incomes.totalAmount)}
              accent="#34d399"
            />
            <StatCard
              label={`Expenses · ${reports.expenses.count} records`}
              value={formatAmount(reports.expenses.totalAmount)}
              accent="#4f8ef7"
            />
            <StatCard
              label={`Budgets · ${reports.budgets.count} records`}
              value={formatAmount(reports.budgets.totalAmount)}
            />
          </div>

          <div className="mt-8 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-[#c9a84c]">Newest users</h2>
            <Link to="/admin/users" className="text-sm text-[#7fb0ff] hover:underline">
              Manage all users →
            </Link>
          </div>

          <div className="mt-3 overflow-x-auto rounded-2xl bg-white/10">
            <table className="w-full text-left text-sm">
              <thead className="text-white/60">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Email</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Joined</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentUsers.map((user) => (
                  <tr key={user._id} className="border-t border-white/10">
                    <td className="px-4 py-3">{user.name}</td>
                    <td className="px-4 py-3 text-white/80">{user.email}</td>
                    <td className="px-4 py-3">
                      <RoleBadge role={user.role} />
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge active={user.isActive !== false} />
                    </td>
                    <td className="px-4 py-3 text-white/70">{formatDate(user.createdAt)}</td>
                  </tr>
                ))}
                {stats.recentUsers.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-6 text-center text-white/60">
                      No users yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-white/50">
            Financial values are system-wide aggregates; individual user transactions are not shown.
          </p>
        </>
      )}
    </div>
  );
}
