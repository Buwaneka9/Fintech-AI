import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaHome, FaPlusCircle, FaListAlt, FaChartPie, FaBars } from 'react-icons/fa';
import logo from '../Assests/logo.webp';

const BudgetSideBar = () => {
  const [isActive, setIsActive] = useState(false);

  return (
    <div className={`flex ${isActive ? 'ml-0' : 'ml-[225px]'} transition-all`}>
      <aside
        className={`fixed top-0 left-0 w-[225px] h-full bg-[#0F1B3C] p-5 transition-all ${isActive ? 'left-[-225px]' : 'left-0'}`}
        aria-label="Budget navigation"
      >
        <div className="text-center mb-8">
          <img src={logo} alt="SmartFin logo" className="w-20 h-20 mx-auto rounded-xl object-cover shadow-lg" />
          <h3 className="text-xl font-semibold text-[#c9a84c] mt-3">SmartFin Budget</h3>
          <p className="text-sm text-gray-300 mt-1">Plan, track and optimize</p>
        </div>

        <nav>
          <ul className="space-y-2">
            <li>
              <Link to="/Dashboard" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-100 hover:bg-[#112744] transition">
                <FaHome className="text-[#c9a84c] w-5 h-5" />
                <span className="font-medium">Dashboard</span>
              </Link>
            </li>
            <li>
              <Link to="/create-budget" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-100 hover:bg-[#112744] transition">
                <FaPlusCircle className="text-[#c9a84c] w-5 h-5" />
                <span className="font-medium">Add Budget</span>
              </Link>
            </li>
            <li>
              <Link to="/BudgetHome" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-100 hover:bg-[#112744] transition">
                <FaListAlt className="text-[#c9a84c] w-5 h-5" />
                <span className="font-medium">All Details</span>
              </Link>
            </li>
            <li>
              <Link to="/BudgetHome" className="flex items-center gap-3 rounded-xl px-4 py-3 text-gray-100 hover:bg-[#112744] transition">
                <FaChartPie className="text-[#c9a84c] w-5 h-5" />
                <span className="font-medium">Report</span>
              </Link>
            </li>
          </ul>
        </nav>
      </aside>

      <div className="flex-1">
        <header className="flex items-center justify-between bg-[#0F1B3C] p-4 border-b border-gray-800">
          <button
            onClick={() => setIsActive(!isActive)}
            aria-label="Toggle sidebar"
            className="text-white text-2xl p-2 rounded-xl hover:bg-[#112744] transition"
          >
            <FaBars />
          </button>
        </header>
      </div>
    </div>
  );
};

export default BudgetSideBar;
