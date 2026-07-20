import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaRegChartBar, FaWallet, FaPercent, FaRobot, FaBars } from 'react-icons/fa';
import logo from '../Assests/logo.webp';

const SideBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className={`flex ${isCollapsed ? 'ml-0' : 'ml-[225px]'} transition-all`}>
      <nav
        className={`fixed top-0 left-0 w-[225px] h-full bg-[#0F1B3C] p-5 transition-all ${isCollapsed ? 'left-[-225px]' : 'left-0'}`}
        aria-label="Main navigation"
      >
        <div className="mb-8 text-center">
          <img src={logo} alt="SmartFin logo" className="w-20 h-20 mx-auto rounded-md object-cover" />
          <h3 className="text-xl font-semibold text-[#c9a84c] mt-3">SmartFin</h3>
          <p className="text-sm text-gray-300 mt-1">Finance management dashboard</p>
        </div>

        <ul className="space-y-1">
          <li>
            <Link to="/" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaHome className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Dashboard</span>
            </Link>
          </li>
          <li>
            <Link to="/Dashboard-Expenses" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaRegChartBar className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Expenses</span>
            </Link>
          </li>
          <li>
            <Link to="/income_dashboard" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaWallet className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Income</span>
            </Link>
          </li>
          <li>
            <Link to="/BudgetHome" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaPercent className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Budget</span>
            </Link>
          </li>
          <li>
            <Link to="/unlock" className="flex items-center gap-3 py-3 px-4 rounded-md text-gray-100 hover:bg-[#0b2742]">
              <FaRobot className="text-[#c9a84c] w-5 h-5" />
              <span className="font-medium">Smart AI</span>
            </Link>
          </li>
        </ul>
      </nav>

      <div className="flex-1">
        <header className="flex items-center justify-between bg-[#0F1B3C] p-4 border-b border-gray-800">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label="Toggle navigation"
            className="text-white text-2xl p-1 rounded hover:bg-[#0b2742]"
          >
            <FaBars />
          </button>
        </header>
      </div>
    </div>
  );
};

export default SideBar;
