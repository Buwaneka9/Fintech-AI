import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  fetchUsers,
  setUserRole,
  setUserActive,
  removeUser,
  errorMessage,
} from "../../services/adminApi";
import { getSession } from "../../utils/auth";
import { RoleBadge, StatusBadge, formatDate } from "./adminUi";

const PAGE_SIZE = 10;

const selectClass =
  "bg-[#0f1729] border border-white/10 rounded-md px-3 py-2 text-sm text-white outline-none focus:border-[#4f8ef7]";

export default function AdminUsers() {
  const myId = getSession()?.userId;

  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  const [busyId, setBusyId] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);

  // Wait until the admin stops typing before searching.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError("");

    fetchUsers({
      page,
      limit: PAGE_SIZE,
      search: debouncedSearch || undefined,
      role: roleFilter || undefined,
      status: statusFilter || undefined,
    })
      .then((data) => {
        if (cancelled) return;
        setUsers(data.users);
        setTotal(data.total);
        setPages(data.pages);
      })
      .catch((err) => {
        if (!cancelled) setError(errorMessage(err, "Could not load users"));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [page, debouncedSearch, roleFilter, statusFilter, reloadKey]);

  const replaceUser = (updated) =>
    setUsers((list) => list.map((u) => (u._id === updated._id ? updated : u)));

  const runAction = async (user, action, successMessage) => {
    setBusyId(user._id);
    try {
      const data = await action();
      if (data?.user) replaceUser(data.user);
      toast.success(successMessage);
      return true;
    } catch (err) {
      toast.error(errorMessage(err));
      return false;
    } finally {
      setBusyId(null);
    }
  };

  const handleRoleChange = (user, newRole) => {
    if (newRole === user.role) return;
    if (!window.confirm(`Change ${user.name}'s role to "${newRole}"?`)) return;
    runAction(user, () => setUserRole(user._id, newRole), "Role updated");
  };

  const handleToggleBlock = (user) => {
    const block = user.isActive !== false;
    const question = block
      ? `Block ${user.name}? They will no longer be able to use the app.`
      : `Unblock ${user.name}?`;
    if (!window.confirm(question)) return;
    runAction(
      user,
      () => setUserActive(user._id, !block),
      block ? "User blocked" : "User unblocked"
    );
  };

  const handleDelete = async (user) => {
    if (!window.confirm(`Permanently delete ${user.name} (${user.email})? This cannot be undone.`)) {
      return;
    }
    const done = await runAction(user, () => removeUser(user._id), "User deleted");
    if (!done) return;

    // Stay on a valid page after deleting the last row of a page.
    if (users.length === 1 && page > 1) {
      setPage((p) => p - 1);
    } else {
      setReloadKey((k) => k + 1);
    }
  };

  return (
    <div className="max-w-6xl">
      <h1 className="text-3xl font-bold" style={{ fontFamily: "Times New Roman" }}>
        Users
      </h1>
      <p className="mt-1 text-white/70">Search accounts, change roles, block or delete users.</p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email"
          aria-label="Search users"
          className="flex-1 min-w-[200px] bg-[#0f1729] border border-white/10 rounded-md px-3 py-2 text-sm text-white placeholder-white/40 outline-none focus:border-[#4f8ef7]"
        />
        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by role"
          className={selectClass}
        >
          <option value="">All roles</option>
          <option value="user">Users</option>
          <option value="admin">Admins</option>
        </select>
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          aria-label="Filter by status"
          className={selectClass}
        >
          <option value="">All statuses</option>
          <option value="active">Active</option>
          <option value="blocked">Blocked</option>
        </select>
      </div>

      {error && (
        <div className="mt-4 p-4 rounded-lg bg-red-500/20 text-red-200" role="alert">
          {error}
        </div>
      )}

      <div className="mt-4 overflow-x-auto rounded-2xl bg-white/10">
        <table className="w-full text-left text-sm">
          <thead className="text-white/60">
            <tr>
              <th className="px-4 py-3 font-medium">User</th>
              <th className="px-4 py-3 font-medium">Role</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Joined</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className={loading ? "opacity-60" : ""}>
            {users.map((user) => {
              const isMe = user._id === myId;
              const active = user.isActive !== false;
              const busy = busyId === user._id;

              return (
                <tr key={user._id} className="border-t border-white/10">
                  <td className="px-4 py-3">
                    <div className="font-medium">
                      {user.name}
                      {isMe && <span className="ml-2 text-xs text-[#c9a84c]">(you)</span>}
                    </div>
                    <div className="text-white/60">{user.email}</div>
                  </td>
                  <td className="px-4 py-3">
                    {isMe ? (
                      <RoleBadge role={user.role} />
                    ) : (
                      <select
                        value={user.role || "user"}
                        onChange={(e) => handleRoleChange(user, e.target.value)}
                        disabled={busy}
                        aria-label={`Role for ${user.name}`}
                        className={selectClass}
                      >
                        <option value="user">User</option>
                        <option value="admin">Admin</option>
                      </select>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge active={active} />
                  </td>
                  <td className="px-4 py-3 text-white/70">{formatDate(user.createdAt)}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleToggleBlock(user)}
                        disabled={isMe || busy}
                        className="px-3 py-1.5 rounded-md text-xs font-semibold bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        {active ? "Block" : "Unblock"}
                      </button>
                      <button
                        onClick={() => handleDelete(user)}
                        disabled={isMe || busy}
                        className="px-3 py-1.5 rounded-md text-xs font-semibold bg-red-500/20 text-red-200 hover:bg-red-500/30 disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {!loading && users.length === 0 && !error && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-white/60">
                  No users match your filters.
                </td>
              </tr>
            )}
            {loading && users.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-white/60">
                  Loading…
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between text-sm text-white/70">
        <span>
          {total} {total === 1 ? "user" : "users"} · page {page} of {pages}
        </span>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(p - 1, 1))}
            disabled={page <= 1 || loading}
            className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Previous
          </button>
          <button
            onClick={() => setPage((p) => Math.min(p + 1, pages))}
            disabled={page >= pages || loading}
            className="px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
