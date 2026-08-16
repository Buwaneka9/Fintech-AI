import React from 'react';
import SideBar from '../Components/SideBar';
import { motion } from "framer-motion";






const Welcome = () => {
  return (
    <div>
      <SideBar />
      <div className="h-[1000px] w-full" style={{ background: 'linear-gradient(120deg, #0f172a 0%, #172554 52%, #1e3a5f 100%)' }}>


        <motion.h1
          className="text-center text-4xl font-extrabold mb-8"
          style={{ fontFamily: 'Times New Roman', color: '#ffffff' }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-[#ffffff]">Welcome</span> To <span className="text-[#ffffff]">FinTech</span> Dashboard
        </motion.h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-6xl ml-[250px] mr-[100px] mt-[100px]">

          <motion.div
            className="p-6 rounded-2xl bg-white bg-opacity-10 backdrop-blur-lg shadow-sm text-left transition-transform transform hover:scale-105 border-l-4"
            style={{ borderColor: '#c9a84c' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: 'rgba(201,168,76,0.08)', color: '#c9a84c' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M5 4a1 1 0 00-1 1v3h16V5a1 1 0 00-1-1H5zm0 5v10a2 2 0 002 2h10a2 2 0 002-2V9H5zm3 2h6v2H8v-2zm0 3h4v2H8v-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mt-1">Budget Management</h3>
                <p className="mt-2 text-sm text-white/70">Track and optimize your spending efficiently.</p>
                <p className="mt-2 text-sm text-white/70">Monitor and grow your income streams.</p><p className="mt-2 text-sm text-white/70">Monitor and grow your income streams.</p><p className="mt-2 text-sm text-white/70">Monitor and grow your income streams.</p>
              </div>
            </div>
          </motion.div>

          {/* Income Management */}
          <motion.div
            className="p-6 rounded-2xl bg-white bg-opacity-10 backdrop-blur-lg shadow-sm text-left transition-transform transform hover:scale-105 border-l-4"
            style={{ borderColor: '#c9a84c' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: 'rgba(201,168,76,0.08)', color: '#c9a84c' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4 19h16v2H4v-2zm2-6h3v6H6v-6zm5-9h3v15h-3V4zm5 8h3v7h-3v-7z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mt-1">Income Management</h3>
                <p className="mt-2 text-sm text-white/70">Monitor and grow your income streams.</p>
              </div>
            </div>
          </motion.div>

          {/* Expense Management */}
          <motion.div
            className="p-6 rounded-2xl bg-white bg-opacity-10 backdrop-blur-lg shadow-sm text-left transition-transform transform hover:scale-105 border-l-4"
            style={{ borderColor: '#c9a84c' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: 'rgba(201,168,76,0.08)', color: '#c9a84c' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 2h12a2 2 0 012 2v16a2 2 0 01-2 2H6a2 2 0 01-2-2V4a2 2 0 012-2zm2 4h8v2H8V6zm0 4h8v2H8v-2zm0 4h8v2H8v-2z" />
                </svg>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mt-1">Expense Management</h3>
                <p className="mt-2 text-sm text-white/70">Categorize and control your expenses effectively.</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            className="p-6 rounded-2xl bg-white bg-opacity-10 backdrop-blur-lg shadow-sm text-center transition-transform transform hover:scale-105 border-l-4 col-span-1 md:col-span-3"
            style={{ borderColor: '#c9a84c' }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <div className="flex items-center justify-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ backgroundColor: 'rgba(201,168,76,0.08)', color: '#c9a84c' }}>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 2h6v2H9V2zm0 4h6v2H9V6zm2 4h2v5h-2V10zm-5 7h12v2H6v-2zm1-4h10v2H7v-2z" />
                </svg>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold text-white mt-1">AI Budget Prediction</h3>
                <p className="mt-2 text-sm text-white/70">Leverage AI to predict and plan your financial future.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>




  );
};

export default Welcome;
