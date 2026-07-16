import React, { useState } from 'react';

const ExepenseSidebar = () => {
  const [isActive, setIsActive] = useState(false);

  const toggleSidebar = () => {
    setIsActive(prev => !prev);
  };

  return (
    <div className="flex">
      <aside
        className={`fixed top-0 left-0 h-full w-60 bg-[#1c0f13] p-6 shadow-2xl transition-transform duration-300 z-20 ${isActive ? 'translate-x-0' : '-translate-x-64'
          }`}
      >
        <div className="mb-8 text-center">
          <img
            className="mx-auto h-20 w-20 rounded-full border border-red-500 object-cover"
            src="src/Assests/logo.webp"
            alt="Fintech logo"
          />
          <h3 className="mt-4 text-xl font-semibold text-white">Fintech</h3>
          <p className="text-sm text-red-200">Expense Management</p>
        </div>

        <nav>
          <ul className="space-y-2">
            <li>
              <a
                href="/Dashboard"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-50 transition-colors duration-200 hover:bg-red-600/20 hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/20 text-red-100">🏠</span>
                <span>Home</span>
              </a>
            </li>
            <li>
              <a
                href="/Dashboard-Expenses"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-50 transition-colors duration-200 hover:bg-red-600/20 hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/20 text-red-100">📊</span>
                <span>Expenses Dashboard</span>
              </a>
            </li>
            <li>
              <a
                href="/Add-Expenses"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-50 transition-colors duration-200 hover:bg-red-600/20 hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/20 text-red-100">➕</span>
                <span>Add Expense</span>
              </a>
            </li>
            <li>
              <a
                href="/Get-all-Expens"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-50 transition-colors duration-200 hover:bg-red-600/20 hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/20 text-red-100">📁</span>
                <span>All Records</span>
              </a>
            </li>
            <li>
              <a
                href="/reportExpences"
                className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-50 transition-colors duration-200 hover:bg-red-600/20 hover:text-white"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-red-500/20 text-red-100">📋</span>
                <span>Reports</span>
              </a>
            </li>
          </ul>
        </nav>
      </aside>

      <div className={`flex-1 transition-all duration-300 ${isActive ? 'ml-60' : 'ml-0'}`}>
        <header className="flex items-center justify-between bg-[#1c0f13] p-5 shadow-lg">
          <button
            onClick={toggleSidebar}
            aria-label="Toggle sidebar"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-red-500 bg-red-500/15 text-white transition hover:bg-red-500/25"
          >
            ☰
          </button>
        </header>
      </div>
    </div>
  );
};

export default ExepenseSidebar;
