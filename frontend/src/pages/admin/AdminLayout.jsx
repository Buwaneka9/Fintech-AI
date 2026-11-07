import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import {
  FaChartPie,
  FaUsers,
  FaHome,
  FaSignOutAlt,
  FaFileInvoiceDollar,
  FaTags,
  FaUserShield,
  FaShieldAlt,
  FaCog,
} from "react-icons/fa";
import logo from "../../Assests/logo.webp";
import { clearSession } from "../../utils/auth";

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742] ${
    isActive ? "bg-[#0b2742] border-l-4 border-[#c9a84c]" : "border-l-4 border-transparent"
  }`;

const mobileLinkClass = ({ isActive }) =>
  `shrink-0 whitespace-nowrap px-3 py-1.5 rounded-md text-sm text-gray-100 ${isActive ? "bg-[#0b2742] text-[#c9a84c]" : ""}`;

const links = [
  { to: "/admin", label: "Admin Dashboard", icon: FaChartPie, end: true },
  { to: "/admin/users", label: "User Management", icon: FaUsers },
  { to: "/admin/reports", label: "Financial Reports", icon: FaFileInvoiceDollar },
  { to: "/admin/categories", label: "Category Management", icon: FaTags },
  { to: "/admin/management", label: "Admin Management", icon: FaUserShield },
  { to: "/admin/activity", label: "Security & Activity Logs", icon: FaShieldAlt },
  { to: "/admin/settings", label: "Settings", icon: FaCog },
];

export default function AdminLayout() {
  const navigate = useNavigate();

  const handleLogout = () => {
    clearSession();
    navigate("/Login");
  };

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: "linear-gradient(120deg, #0f172a 0%, #172554 52%, #1e3a5f 100%)" }}
    >
      {/* Sidebar (tablet and desktop) */}
      <aside
        className="hidden md:flex fixed top-0 left-0 h-full w-[225px] flex-col justify-between bg-[#0F1B3C] p-5"
        aria-label="Admin navigation"
      >
        <div>
          <div className="mb-8 text-center">
            <img src={logo} alt="SmartFin logo" className="w-20 h-20 mx-auto rounded-md object-cover" />
            <h3 className="text-xl font-semibold text-[#c9a84c] mt-3">SmartFin</h3>
            <p className="text-sm text-gray-300 mt-1">Admin panel</p>
          </div>

          <nav className="space-y-1">
            {links.map(({ to, label, icon: Icon, end }) => (
              <NavLink key={to} to={to} end={end} className={linkClass}>
                <Icon className="h-5 w-5 shrink-0 text-[#c9a84c]" />
                <span className="font-medium">{label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="space-y-1">
          <NavLink to="/Dashboard" className={linkClass}>
            <FaHome className="text-[#c9a84c] w-5 h-5" />
            <span className="font-medium">User dashboard</span>
          </NavLink>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742] border-l-4 border-transparent"
          >
            <FaSignOutAlt className="text-[#c9a84c] w-5 h-5" />
            <span className="font-medium">Log out</span>
          </button>
        </div>
      </aside>

      <div className="md:ml-[225px]">
        {/* Top bar (phones) */}
        <header className="md:hidden bg-[#0F1B3C] p-3">
          <nav className="flex gap-2 overflow-x-auto pb-2" aria-label="Admin navigation">
            {links.map(({ to, label, end }) => (
              <NavLink key={to} to={to} end={end} className={mobileLinkClass}>{label}</NavLink>
            ))}
            <NavLink to="/Dashboard" className={mobileLinkClass}>User dashboard</NavLink>
            <button onClick={handleLogout} className="shrink-0 px-3 py-1.5 rounded-md text-sm text-gray-100">
              Log out
            </button>
          </nav>
        </header>

        <main className="p-4 md:p-10">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
}
