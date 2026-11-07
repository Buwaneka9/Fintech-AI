// Small shared pieces for the admin pages.

export const formatDate = (value) => (value ? new Date(value).toLocaleDateString() : "—");
export const formatDateTime = (value) => (value ? new Date(value).toLocaleString() : "—");

export const RoleBadge = ({ role }) => (
  <span
    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
      role === "admin" ? "bg-[#c9a84c]/20 text-[#c9a84c]" : "bg-[#4f8ef7]/20 text-[#7fb0ff]"
    }`}
  >
    {role === "admin" ? "Admin" : "User"}
  </span>
);

export const StatusBadge = ({ active }) => (
  <span
    className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold ${
      active ? "bg-emerald-500/20 text-emerald-300" : "bg-red-500/20 text-red-300"
    }`}
  >
    {active ? "Active" : "Blocked"}
  </span>
);
