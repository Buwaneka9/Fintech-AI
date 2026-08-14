import React from 'react';
import BudgetPanel from '../Components/BudgetPanel';
//home
const Home = () => {
  return (
    <section className="home grid grid-cols-[48%_48%] place-items-center gap-4 overflow-hidden px-8 py-10 min-h-screen" style={{ background: 'linear-gradient(120deg, #0b1220 0%, #16203b 55%, #1f3b62 100%)' }}>
      <div className="description text-white px-4 flex flex-col items-center justify-center text-center">
        <div className="flex items-center gap-4 mb-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ background: 'linear-gradient(135deg,#34D399,#60A5FA,#C084FC)' }}>
            SF
          </div>
          <h1 className="title font-sans text-4xl sm:text-5xl lg:text-6xl leading-tight text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] via-[#60A5FA] to-[#C084FC] font-extrabold tracking-tight">
            SmartFin
          </h1>
        </div>

        <p className="paragraph font-[Nunito], sans-serif text-lg sm:text-xl leading-relaxed mb-6 text-white/80 max-w-lg">
          Take control of your finances with our intelligent budget prediction tool. Powered by AI, our application helps you plan and manage your budget by analyzing spending patterns and forecasting future expenses. Stay on track with personalized insights for smarter financial decisions.
        </p>
        <form id="form" autoComplete="off" className="relative flex items-center gap-4">
          <button type="submit" className="btn bg-gradient-to-r from-[#76A73F] via-[#338F76] to-[#7398F2] text-white text-base font-medium px-5 py-2.5 rounded-lg shadow-md hover:bg-gradient-to-l transition-all">
            <span><a href='/Login'>Login</a></span>
            <ion-icon name="arrow-forward-outline"></ion-icon>
          </button>
          <button type="submit" className="btn bg-gradient-to-r from-[#76A73F] via-[#338F76] to-[#7398F2] text-white text-base font-medium px-5 py-2.5 rounded-lg shadow-md hover:bg-gradient-to-l transition-all">
            <span><a href='/Userregister'>Sign Up Here</a></span>
            <ion-icon name="arrow-forward-outline"></ion-icon>
          </button>
        </form>
      </div>

      <div className="flex justify-end w-full">
        <BudgetPanel />
      </div>
    </section>
  );
}

export default Home;
