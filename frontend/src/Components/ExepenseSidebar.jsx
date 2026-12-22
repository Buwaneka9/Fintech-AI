import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LuChartNoAxesColumnIncreasing,
  LuChevronLeft,
  LuChevronRight,
  LuFileText,
  LuFolder,
  LuHouse,
  LuPlus,
} from 'react-icons/lu';
import logo from '../Assests/logo.webp';

const navigation = [
  { to: '/Dashboard', label: 'Home', icon: LuHouse, end: true },
  { to: '/Dashboard-Expenses', label: 'Expenses Dashboard', icon: LuChartNoAxesColumnIncreasing, end: true },
  { to: '/Add-Expenses', label: 'Add Expense', icon: LuPlus, end: true },
  { to: '/Get-all-Expens', label: 'All Records', icon: LuFolder, end: true },
  { to: '/reportExpences', label: 'Reports', icon: LuFileText, end: true },
];

const ExepenseSidebar = ({ collapsed, mobileOpen, onCollapse, onMobileClose }) => (
  <>
    {mobileOpen && (
      <button
        type="button"
        className="expenses-sidebar-backdrop"
        aria-label="Close navigation"
        onClick={onMobileClose}
      />
    )}
    <aside
      id="expenses-sidebar"
      className={`expenses-sidebar${collapsed ? ' expenses-sidebar-collapsed' : ''}${mobileOpen ? ' expenses-sidebar-mobile-open' : ''}`}
      aria-label="Expenses navigation"
    >
      <NavLink to="/Dashboard" className="expenses-brand" onClick={onMobileClose}>
        <span className="expenses-brand-mark"><img src={logo} alt="" /></span>
        {!collapsed && <span>Fintech<span>AI</span></span>}
      </NavLink>

      <span className="expenses-nav-label">{!collapsed && 'MENU'}</span>
      <nav className="expenses-nav">
        {navigation.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onMobileClose}
            title={collapsed ? label : undefined}
            className={({ isActive }) => `expenses-nav-link${isActive ? ' expenses-nav-link-active' : ''}`}
          >
            <Icon aria-hidden="true" />
            {!collapsed && <span>{label}</span>}
            {!collapsed && <span className="expenses-nav-indicator" />}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        className="expenses-sidebar-collapse"
        onClick={onCollapse}
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <LuChevronRight /> : <><LuChevronLeft /><span>Collapse menu</span></>}
      </button>
    </aside>
  </>
);

export default ExepenseSidebar;
