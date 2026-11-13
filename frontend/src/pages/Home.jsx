import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowDownRight,
  FiArrowRight,
  FiBarChart2,
  FiCheck,
  FiChevronRight,
  FiCreditCard,
  FiDollarSign,
  FiMenu,
  FiPieChart,
  FiShield,
  FiTarget,
  FiTrendingUp,
  FiX,
  FiZap,
} from 'react-icons/fi';
import '../landing.css';

const features = [
  {
    icon: FiCreditCard,
    title: 'Smart Expense Tracking',
    description: 'Record and categorize everyday spending to see where your money goes.',
    tone: 'green',
  },
  {
    icon: FiTrendingUp,
    title: 'Income Management',
    description: 'Bring your income sources together and keep a clear view of your cash flow.',
    tone: 'blue',
  },
  {
    icon: FiPieChart,
    title: 'Budget Planning',
    description: 'Set practical budgets, monitor progress, and stay ahead of your spending.',
    tone: 'amber',
  },
  {
    icon: FiZap,
    title: 'AI Financial Insights',
    description: 'Explore patterns in your finances and get helpful, data-informed guidance.',
    tone: 'violet',
  },
  {
    icon: FiBarChart2,
    title: 'Financial Reports',
    description: 'Review spending trends and financial summaries in one easy-to-read view.',
    tone: 'cyan',
  },
  {
    icon: FiTarget,
    title: 'Savings Goals',
    description: 'Set a target for what matters and follow your progress along the way.',
    tone: 'rose',
  },
];

const steps = [
  {
    number: '01',
    title: 'Create your account',
    description: 'Register securely and set up your financial profile in just a few minutes.',
  },
  {
    number: '02',
    title: 'Track your finances',
    description: 'Add income, expenses, and budgets to build a clearer picture of your money.',
  },
  {
    number: '03',
    title: 'Get AI insights',
    description: 'Understand your spending patterns and make more informed decisions.',
  },
];

const benefits = [
  'Better financial awareness',
  'Smarter budgeting decisions',
  'Improved expense control',
  'Easy financial monitoring',
  'Data-driven financial insights',
  'Secure financial management',
];

function Brand({ light = false }) {
  return (
    <Link className={`fin-brand${light ? ' fin-brand-light' : ''}`} to="/" aria-label="Fintech AI home">
      <span className="fin-brand-mark" aria-hidden="true">
        <FiTrendingUp />
      </span>
      <span>Fintech<span className="fin-brand-accent">AI</span></span>
    </Link>
  );
}

function DashboardPreview() {
  return (
    <div className="preview-wrap" aria-label="Illustrative Fintech AI dashboard preview">
      <div className="preview-orbit preview-orbit-one" />
      <div className="preview-orbit preview-orbit-two" />
      <div className="preview-card">
        <div className="preview-header">
          <div>
            <p className="preview-eyebrow">OVERVIEW</p>
            <h2>Your finances</h2>
          </div>
          <span className="preview-period">This month <FiChevronRight aria-hidden="true" /></span>
        </div>

        <div className="balance-card">
          <div className="balance-topline">
            <span>Total balance</span>
            <span className="balance-icon"><FiDollarSign aria-hidden="true" /></span>
          </div>
          <p className="balance-amount">$24,680<span>.50</span></p>
          <p className="balance-note"><FiTrendingUp aria-hidden="true" /> +8.2% <span>compared to last month</span></p>
          <div className="balance-chart" aria-hidden="true">
            <svg viewBox="0 0 500 82" preserveAspectRatio="none">
              <defs>
                <linearGradient id="preview-chart-fill" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#52c89a" stopOpacity=".25" />
                  <stop offset="100%" stopColor="#52c89a" stopOpacity="0" />
                </linearGradient>
              </defs>
              <path d="M0 65 C28 59 36 67 64 48 S102 53 130 40 158 54 192 34 227 41 254 26 286 44 319 20 352 40 382 19 421 31 449 9 480 20 500 5 V82 H0Z" fill="url(#preview-chart-fill)" />
              <path d="M0 65 C28 59 36 67 64 48 S102 53 130 40 158 54 192 34 227 41 254 26 286 44 319 20 352 40 382 19 421 31 449 9 480 20 500 5" fill="none" stroke="#52c89a" strokeWidth="3" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>

        <div className="preview-stats">
          <div className="preview-stat">
            <span className="stat-icon stat-income"><FiArrowDownRight aria-hidden="true" /></span>
            <span className="stat-copy"><small>Monthly income</small><strong>$5,420.00</strong></span>
            <span className="stat-change">+6.4%</span>
          </div>
          <div className="preview-stat">
            <span className="stat-icon stat-expense"><FiArrowDownRight aria-hidden="true" /></span>
            <span className="stat-copy"><small>Monthly expenses</small><strong>$2,180.00</strong></span>
            <span className="stat-change negative">−2.1%</span>
          </div>
        </div>

        <div className="preview-bottom">
          <div className="savings-panel">
            <div className="panel-title"><span>Savings overview</span><FiChevronRight aria-hidden="true" /></div>
            <div className="savings-row">
              <div className="savings-ring"><span>68%</span></div>
              <div><strong>$3,400</strong><small>of $5,000 goal</small></div>
            </div>
          </div>
          <div className="insight-panel">
            <div className="panel-title"><span><FiZap aria-hidden="true" /> AI insight</span><span className="insight-dot" /></div>
            <p>Your savings are trending up. Keep your monthly plan on track.</p>
          </div>
        </div>
        <p className="preview-disclaimer">Illustrative dashboard preview</p>
      </div>
      <div className="preview-float preview-float-left"><span className="float-icon"><FiDollarSign /></span><span><small>Saving well</small><strong>On track</strong></span></div>
      <div className="preview-float preview-float-right"><span className="float-icon float-icon-green"><FiTrendingUp /></span><span><small>Monthly growth</small><strong>+8.2%</strong></span></div>
    </div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="fintech-landing">
      <header className="fin-header">
        <div className="fin-nav-container">
          <Brand />
          <button
            type="button"
            className="fin-menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
          <nav className={`fin-nav${menuOpen ? ' fin-nav-open' : ''}`} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#features" onClick={closeMenu}>Features</a>
            <a href="#about" onClick={closeMenu}>About us</a>
            <a href="#contact" onClick={closeMenu}>Contact</a>
            <div className="fin-nav-actions">
              <Link className="fin-login-link" to="/Login" onClick={closeMenu}>Log in</Link>
              <Link className="fin-button fin-button-primary fin-button-nav" to="/Userregister" onClick={closeMenu}>
                Get started <FiArrowRight aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="fin-hero" id="home">
          <div className="fin-hero-inner">
            <div className="fin-hero-copy">
              <span className="fin-kicker"><span className="kicker-pulse" /> A clearer view of your money</span>
              <h1>Take control of your financial future <span>with AI.</span></h1>
              <p>Manage your expenses, track your income, monitor your budgets, and gain intelligent financial insights with Fintech AI. Make smarter financial decisions with the power of artificial intelligence.</p>
              <div className="fin-hero-actions">
                <Link className="fin-button fin-button-primary" to="/Userregister">
                  Get started <FiArrowRight aria-hidden="true" />
                </Link>
                <a className="fin-button fin-button-secondary" href="#features">
                  Explore features <span className="button-play"><FiArrowRight aria-hidden="true" /></span>
                </a>
              </div>
              <div className="fin-hero-proof">
                <span className="proof-check"><FiCheck aria-hidden="true" /></span>
                <span>One thoughtful place for your financial picture</span>
              </div>
            </div>
            <DashboardPreview />
          </div>
          <div className="fin-hero-bottom" aria-hidden="true"><span /> Designed for everyday financial clarity</div>
        </section>

        <section className="fin-section fin-features" id="features">
          <div className="fin-container">
            <SectionHeading
              eyebrow="The essentials, thoughtfully connected"
              title="Everything you need to manage your money"
              description="From daily spending to long-term goals, bring your financial habits into focus with simple, useful tools."
            />
            <div className="feature-grid">
              {features.map(({ icon: Icon, title, description, tone }, index) => (
                <article className="feature-card" key={title} style={{ '--card-index': index }}>
                  <span className={`feature-icon feature-icon-${tone}`}><Icon aria-hidden="true" /></span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <span className="feature-arrow" aria-hidden="true"><FiArrowRight /></span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fin-section fin-steps-section">
          <div className="fin-container">
            <SectionHeading
              eyebrow="Simple by design"
              title="Manage your finances in three simple steps"
              description="Start with the basics and build a more confident picture of your finances over time."
            />
            <div className="steps-grid">
              {steps.map(({ number, title, description }, index) => (
                <article className="step-card" key={number}>
                  <div className="step-top"><span className="step-number">{number}</span>{index < steps.length - 1 && <span className="step-connector" />}</div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="fin-ai-section" id="about">
          <div className="fin-container ai-layout">
            <div className="ai-copy">
              <span className="section-eyebrow">A little more insight</span>
              <h2>Your personal AI financial assistant</h2>
              <p className="ai-description">Go beyond traditional expense tracking. Fintech AI helps you understand your financial behaviour, identify spending patterns, and discover opportunities to improve your financial health.</p>
              <div className="ai-insights" aria-label="Demonstration examples of AI-generated insights">
                <div className="ai-insight">
                  <span className="ai-insight-icon"><FiBarChart2 aria-hidden="true" /></span>
                  <p>Your food expenses increased by 15% this month.</p>
                  <span className="demo-label">Example</span>
                </div>
                <div className="ai-insight">
                  <span className="ai-insight-icon ai-insight-amber"><FiPieChart aria-hidden="true" /></span>
                  <p>You are spending more than your planned entertainment budget.</p>
                  <span className="demo-label">Example</span>
                </div>
                <div className="ai-insight">
                  <span className="ai-insight-icon ai-insight-blue"><FiTarget aria-hidden="true" /></span>
                  <p>You could save more by reducing unnecessary expenses.</p>
                  <span className="demo-label">Example</span>
                </div>
              </div>
              <p className="ai-demo-note">Demonstration examples — insights depend on the financial data available in your account.</p>
            </div>
            <div className="ai-visual">
              <div className="ai-visual-glow" />
              <div className="ai-orb"><FiZap aria-hidden="true" /></div>
              <div className="ai-visual-card">
                <div className="ai-visual-header"><span className="ai-spark"><FiZap aria-hidden="true" /></span><span>Financial snapshot</span><span className="ai-live"><i /> Example</span></div>
                <p className="ai-visual-title">Your spending rhythm</p>
                <div className="ai-bars" aria-hidden="true">
                  {[48, 65, 42, 78, 55, 88, 63, 72, 50, 94, 68, 80].map((height, index) => (
                    <span key={index} style={{ '--bar-height': `${height}%`, '--bar-index': index }} />
                  ))}
                </div>
                <div className="ai-bars-labels"><span>Week 1</span><span>Week 2</span><span>Week 3</span><span>Week 4</span></div>
                <div className="ai-recommendation"><span className="recommendation-check"><FiCheck aria-hidden="true" /></span><span><small>Suggested focus</small><strong>Review recurring expenses</strong></span><FiChevronRight aria-hidden="true" /></div>
              </div>
              <div className="ai-visual-caption"><FiShield aria-hidden="true" /> Your finances stay in your hands</div>
            </div>
          </div>
        </section>

        <section className="fin-section fin-benefits">
          <div className="fin-container benefits-layout">
            <div className="benefits-intro">
              <span className="section-eyebrow">Built around your goals</span>
              <h2>Why choose Fintech AI?</h2>
              <p>Good financial decisions start with a clear picture. Keep the important details together and make progress at your own pace.</p>
              <Link to="/Userregister" className="text-link">Make a confident start <FiArrowRight aria-hidden="true" /></Link>
            </div>
            <div className="benefits-grid">
              {benefits.map((benefit) => (
                <div className="benefit-item" key={benefit}><span><FiCheck aria-hidden="true" /></span>{benefit}</div>
              ))}
            </div>
          </div>
        </section>

        <section className="fin-cta">
          <div className="fin-container cta-inner">
            <div className="cta-decoration cta-decoration-one" aria-hidden="true" />
            <div className="cta-decoration cta-decoration-two" aria-hidden="true" />
            <span className="cta-eyebrow">Your next step starts here</span>
            <h2>Start your journey towards smarter financial management</h2>
            <p>Take the first step towards understanding and improving your financial habits.</p>
            <Link to="/Userregister" className="fin-button fin-button-cta">Get started today <FiArrowRight aria-hidden="true" /></Link>
          </div>
        </section>
      </main>

      <footer className="fin-footer" id="contact">
        <div className="fin-container">
          <div className="footer-main">
            <div className="footer-brand-block">
              <Brand light />
              <p>A more thoughtful way to understand your money, build better habits, and plan what comes next.</p>
            </div>
            <div className="footer-column">
              <h3>Explore</h3>
              <a href="#home">Home</a>
              <a href="#features">Features</a>
              <a href="#about">About us</a>
            </div>
            <div className="footer-column">
              <h3>Get started</h3>
              <Link to="/Login">Log in</Link>
              <Link to="/Userregister">Create an account</Link>
              <a href="#contact">Contact</a>
            </div>
            <div className="footer-column footer-support">
              <h3>Here to help</h3>
              <p>For account support, sign in to your Fintech AI account.</p>
              <Link to="/Login" className="footer-contact-link">Go to login <FiArrowRight aria-hidden="true" /></Link>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Fintech AI. All rights reserved.</span>
            <div className="footer-legal"><span>Privacy Policy</span><span>Terms &amp; Conditions</span></div>
            <span className="footer-built">Designed for financial clarity</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Home;
