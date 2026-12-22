import React, { useState } from 'react';
import { LuMenu, LuX } from 'react-icons/lu';
import ExepenseSidebar from '../Components/ExepenseSidebar';
import MonthlyExpensesChart from '../Components/MonthlyExpensesChart';
import CategoryWiseExpensesChart from '../Components/CategoryWiseExpensesChart';
import '../expenses-dashboard.css';

const ExpensesDash = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className={`expenses-dashboard${sidebarCollapsed ? ' expenses-dashboard-collapsed' : ''}`}>
      <ExepenseSidebar
        collapsed={sidebarCollapsed}
        mobileOpen={mobileMenuOpen}
        onCollapse={() => setSidebarCollapsed((collapsed) => !collapsed)}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <header className="expenses-topbar">
        <button
          type="button"
          className="expenses-menu-button"
          aria-label="Toggle navigation"
          aria-controls="expenses-sidebar"
          onClick={() => {
            if (window.matchMedia('(max-width: 700px)').matches) {
              setSidebarCollapsed(false);
              setMobileMenuOpen((open) => !open);
            } else {
              setSidebarCollapsed((collapsed) => !collapsed);
            }
          }}
        >
          {mobileMenuOpen ? <LuX aria-hidden="true" /> : <LuMenu aria-hidden="true" />}
        </button>
        <span className="expenses-topbar-brand">Fintech<span>AI</span></span>
        <span className="expenses-topbar-caption">Your finances, at a glance</span>
      </header>

      <main className="expenses-main">
        <div className="expenses-page">
          <section className="expenses-heading">
            <div>
              <h1>Expense Overview</h1>
              <p>Monitor, analyze, and manage your spending efficiently.</p>
            </div>
          </section>

          <section className="expenses-chart-grid" aria-label="Expense analytics">
            <MonthlyExpensesChart />
            <CategoryWiseExpensesChart />
          </section>
        </div>
      </main>
    </div>
  );
};

export default ExpensesDash;
