import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../services/adminAuthApi";
import { getSession } from "../utils/auth";

// Any logged-in user (user or admin). Visitors are sent to the login page.
// Use it as a layout route (renders the nested routes) or by wrapping an element.
export function ProtectedRoute({ children }) {
  if (!getSession()) {
    return <Navigate to="/Login" replace />;
  }
  return children ?? <Outlet />;
}

// Admins only. Logged-in normal users are sent back to their own dashboard.
export function AdminRoute({ children }) {
  const session = getSession();
  const userId = session?.userId;
  const [retry, setRetry] = useState(0);
  const [verification, setVerification] = useState({ status: "loading", user: null, error: "" });

  useEffect(() => {
    let active = true;
    if (!userId) return undefined;

    getCurrentUser()
      .then((user) => {
        if (active) setVerification({ status: "verified", user, error: "" });
      })
      .catch((error) => {
        if (!active) return;
        const status = error.response?.status;
        setVerification({
          status: status === 401 ? "unauthorized" : "error",
          user: null,
          error: error.response?.data?.message || "Could not verify administrator access.",
        });
      });

    return () => {
      active = false;
    };
  }, [userId, retry]);

  if (!session) {
    return <Navigate to="/Login" replace />;
  }
  if (verification.status === "loading") {
    return <div className="min-h-screen flex items-center justify-center bg-[#0f172a] text-white/70">Verifying administrator access…</div>;
  }
  if (verification.status === "unauthorized") {
    return <Navigate to="/Login" replace />;
  }
  if (verification.status === "error") {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#0f172a] p-6 text-white">
        <p role="alert" className="max-w-lg rounded-xl border border-red-400/30 bg-red-500/10 p-5 text-red-100">
          {verification.error}
        </p>
        <button
          type="button"
          onClick={() => {
            setVerification({ status: "loading", user: null, error: "" });
            setRetry((value) => value + 1);
          }}
          className="ml-4 rounded-lg border border-white/20 px-4 py-2 text-sm text-white hover:bg-white/10"
        >
          Retry
        </button>
      </main>
    );
  }
  if (verification.user?.role !== "admin") {
    return <Navigate to="/Dashboard" replace />;
  }
  return children ?? <Outlet />;
}
