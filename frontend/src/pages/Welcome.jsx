import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  FiArrowDownRight,
  FiArrowRight,
  FiArrowUpRight,
  FiBarChart2,
  FiCalendar,
  FiCheck,
  FiChevronDown,
  FiCreditCard,
  FiDollarSign,
  FiMoreHorizontal,
  FiPieChart,
  FiPlus,
  FiTarget,
  FiTrendingUp,
  FiZap,
} from 'react-icons/fi';
import SideBar from '../Components/SideBar';
import { listIncomes } from '../services/incomeApi';
import { listExpenses } from '../services/expensesApi';
import { getAllBudgets } from '../services/api';
import { getCurrentUser } from '../services/profileApi';

const CATEGORY_COLORS = ['#16A36A', '#2563EB', '#F59E0B', '#8B5CF6', '#EF4444', '#0EA5A4', '#64748B'];
const currency = new Intl.NumberFormat('en', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
const monthFormatter = new Intl.DateTimeFormat('en', { month: 'short' });
const dateFormatter = new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' });

const amountOf = (record) => {
  const amount = Number(record.amount);
  return Number.isFinite(amount) ? amount : 0;
};

const dateOf = (record) => {
  const date = new Date(record.date);
  return Number.isNaN(date.getTime()) ? null : date;
};

const isSameMonth = (date, month) =>
  date && date.getMonth() === month.getMonth() && date.getFullYear() === month.getFullYear();

const getMonthlyAmount = (records, month) =>
  records.reduce((total, record) => total + (isSameMonth(dateOf(record), month) ? amountOf(record) : 0), 0);

const formatCurrency = (amount) => `Rs. ${currency.format(amount)}`;

const getGreetingName = (profile) => {
  const name = profile?.name?.trim();
  return name ? `, ${name.split(/\s+/)[0]}` : '';
};

const loadCollection = async (request, label) => {
  const result = await request();
  const records = Array.isArray(result?.data) ? result.data : result;
  if (!Array.isArray(records)) {
    throw new Error(`The ${label} service returned an unexpected response.`);
  }
  return records;
};

function MetricCard({ title, amount, description, icon: Icon, tone, link, loading, error }) {
  const content = (
    <>
      <div className={`dashboard-metric-icon metric-icon-${tone}`}><Icon aria-hidden="true" /></div>
      <span className="dashboard-metric-more" aria-hidden="true"><FiMoreHorizontal /></span>
      <p className="dashboard-metric-title">{title}</p>
      <strong className="dashboard-metric-value">
        {error ? 'Unavailable' : loading ? <span className="metric-skeleton" /> : amount}
      </strong>
      <span className={`dashboard-metric-description${error ? ' metric-error' : ''}`}>
        {error || description}
      </span>
      {link && <span className="dashboard-metric-link">View details <FiArrowRight aria-hidden="true" /></span>}
    </>
  );

  return link ? (
    <Link to={link} className={`dashboard-metric-card dashboard-metric-${tone}`}>
      {content}
    </Link>
  ) : (
    <article className={`dashboard-metric-card dashboard-metric-${tone}`}>
      {content}
    </article>
  );
}

function FeatureCard({ to, title, description, icon: Icon, featured = false }) {
  return (
    <Link to={to} className={`dashboard-feature-card${featured ? ' dashboard-feature-ai' : ''}`}>
      <span className="dashboard-feature-icon"><Icon aria-hidden="true" /></span>
      {featured && <span className="dashboard-feature-tag">AI powered</span>}
      <span className="dashboard-feature-title">{title}</span>
      <span className="dashboard-feature-description">{description}</span>
      <span className="dashboard-feature-arrow" aria-hidden="true"><FiArrowRight /></span>
    </Link>
  );
}

function EmptyChart({ message }) {
  return <div className="dashboard-chart-empty"><span><FiBarChart2 aria-hidden="true" /></span>{message}</div>;
}

const Welcome = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [incomes, setIncomes] = useState(null);
  const [expenses, setExpenses] = useState(null);
  const [budgets, setBudgets] = useState(null);
  const [profile, setProfile] = useState(null);
  const [errors, setErrors] = useState({});
  const [transactionMenuOpen, setTransactionMenuOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [now] = useState(() => new Date());

  useEffect(() => {
    let active = true;
    const collections = [
      ['incomes', () => loadCollection(listIncomes, 'income')],
      ['expenses', () => loadCollection(listExpenses, 'expense')],
      ['budgets', () => loadCollection(getAllBudgets, 'budget')],
      ['profile', getCurrentUser],
    ];

    Promise.allSettled(collections.map(([, request]) => request()))
      .then((results) => {
        if (!active) return;
        const nextErrors = {};
        results.forEach((result, index) => {
          const [key] = collections[index];
          if (result.status === 'fulfilled') {
            if (key === 'profile') setProfile(result.value);
            else if (key === 'incomes') setIncomes(result.value);
            else if (key === 'expenses') setExpenses(result.value);
            else setBudgets(result.value);
          } else {
            console.error(`Error fetching dashboard ${key}:`, result.reason);
            nextErrors[key] = result.reason?.response?.data?.message || `Could not load ${key}.`;
            if (key === 'incomes') setIncomes([]);
            if (key === 'expenses') setExpenses([]);
            if (key === 'budgets') setBudgets([]);
          }
        });
        setErrors(nextErrors);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const monthlyData = useMemo(() => {
    if (!incomes || !expenses) return [];
    return Array.from({ length: 6 }, (_, index) => {
      const month = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
      const key = `${month.getFullYear()}-${month.getMonth()}`;
      const totalFor = (records) => records.reduce((total, record) => {
        const date = dateOf(record);
        return total + (date && `${date.getFullYear()}-${date.getMonth()}` === key ? amountOf(record) : 0);
      }, 0);
      return {
        month: monthFormatter.format(month),
        income: totalFor(incomes),
        expenses: totalFor(expenses),
      };
    });
  }, [incomes, expenses, now]);

  const summary = useMemo(() => {
    const thisMonthIncomes = incomes ? getMonthlyAmount(incomes, now) : null;
    const thisMonthExpenses = expenses ? getMonthlyAmount(expenses, now) : null;
    const thisMonthBudgets = budgets
      ? budgets.filter((budget) => {
        const startDate = new Date(budget.startDate);
        return !Number.isNaN(startDate.getTime()) && isSameMonth(startDate, now);
      })
      : null;
    const budgetTotal = thisMonthBudgets
      ? thisMonthBudgets.reduce((total, budget) => total + amountOf(budget), 0)
      : null;

    const categories = new Map();
    expenses?.forEach((expense) => {
      if (!isSameMonth(dateOf(expense), now)) return;
      const category = expense.category || 'Other';
      categories.set(category, (categories.get(category) || 0) + amountOf(expense));
    });

    const transactions = [
      ...(incomes || []).map((income) => ({
        id: `income-${income._id}`,
        kind: 'income',
        title: income.incomeSource || income.incomeCategory || 'Income',
        detail: income.incomeCategory || 'Income',
        amount: amountOf(income),
        date: dateOf(income),
      })),
      ...(expenses || []).map((expense) => ({
        id: `expense-${expense._id}`,
        kind: 'expense',
        title: expense.name || expense.category || 'Expense',
        detail: expense.category || 'Expense',
        amount: amountOf(expense),
        date: dateOf(expense),
      })),
    ].filter((transaction) => transaction.date)
      .sort((a, b) => b.date - a.date)
      .slice(0, 5);

    return {
      income: thisMonthIncomes,
      expenses: thisMonthExpenses,
      balance: thisMonthIncomes === null || thisMonthExpenses === null
        ? null
        : thisMonthIncomes - thisMonthExpenses,
      budgets: budgetTotal,
      budgetUsage: budgetTotal > 0 && thisMonthExpenses !== null
        ? Math.min((thisMonthExpenses / budgetTotal) * 100, 100)
        : 0,
      budgetSpent: thisMonthExpenses,
      categories: [...categories.entries()]
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value)
        .slice(0, 6),
      transactions,
    };
  }, [incomes, expenses, budgets, now]);

  const chartError = errors.incomes || errors.expenses;

  return (
    <div className={`fin-dashboard${sidebarCollapsed ? ' fin-dashboard-collapsed' : ''}`}>
      <SideBar onCollapsedChange={setSidebarCollapsed} profile={profile} loadProfile={false} />

      <main className="dashboard-main">
        <div className="dashboard-page">
          <section className="dashboard-welcome">
            <div>
              <span className="dashboard-eyebrow"><span /> YOUR FINANCIAL OVERVIEW</span>
              <h1>Welcome back{getGreetingName(profile)}!</h1>
              <p>Here&apos;s an overview of your financial activities and progress.</p>
            </div>
            <div className="dashboard-welcome-actions">
              <div className="dashboard-date"><FiCalendar aria-hidden="true" /><span>{dateFormatter.format(now)}</span></div>
              <div className="dashboard-transaction-wrap">
                <button
                  type="button"
                  className="dashboard-add-button"
                  aria-expanded={transactionMenuOpen}
                  onClick={() => setTransactionMenuOpen((open) => !open)}
                >
                  <FiPlus aria-hidden="true" /> Add transaction <FiChevronDown className="add-button-chevron" aria-hidden="true" />
                </button>
                {transactionMenuOpen && (
                  <div className="dashboard-transaction-menu">
                    <Link to="/Add-Expenses" onClick={() => setTransactionMenuOpen(false)}><FiArrowDownRight aria-hidden="true" /> Add expense</Link>
                    <Link to="/income_form" onClick={() => setTransactionMenuOpen(false)}><FiArrowUpRight aria-hidden="true" /> Add income</Link>
                  </div>
                )}
              </div>
            </div>
          </section>

          {Object.keys(errors).length > 0 && (
            <div className="dashboard-data-notice" role="status">
              Some dashboard data could not be loaded. Affected sections are marked below; please refresh to try again.
            </div>
          )}

          <section className="dashboard-metrics" aria-label="Monthly financial summary">
            <MetricCard
              title="Total income"
              amount={summary.income === null ? '' : formatCurrency(summary.income)}
              description="Received this month"
              icon={FiArrowDownRight}
              tone="income"
              link="/income_dashboard"
              loading={loading}
              error={errors.incomes}
            />
            <MetricCard
              title="Total expenses"
              amount={summary.expenses === null ? '' : formatCurrency(summary.expenses)}
              description="Spent this month"
              icon={FiCreditCard}
              tone="expense"
              link="/Dashboard-Expenses"
              loading={loading}
              error={errors.expenses}
            />
            <MetricCard
              title="Available balance"
              amount={summary.balance === null ? '' : formatCurrency(summary.balance)}
              description="Income minus expenses this month"
              icon={FiDollarSign}
              tone="balance"
              loading={loading}
              error={errors.incomes || errors.expenses}
            />
            <MetricCard
              title="Budget overview"
              amount={summary.budgets === null ? '' : formatCurrency(summary.budgets)}
              description={summary.budgets === 0 ? 'No budgets set this month' : 'Budgeted this month'}
              icon={FiTarget}
              tone="budget"
              link="/BudgetHome"
              loading={loading}
              error={errors.budgets}
            />
          </section>

          <section className="dashboard-feature-section">
            <div className="dashboard-section-heading">
              <div>
                <span className="dashboard-eyebrow">YOUR TOOLSss</span>
                <h2>Manage your finances</h2>
              </div>
              <span className="dashboard-section-caption">Everything in one place</span>
            </div>
            <div className="dashboard-feature-grid">
              <FeatureCard
                to="/BudgetHome"
                title="Budget Management"
                description="Track planned spending and keep your budget on course."
                icon={FiTarget}
              />
              <FeatureCard
                to="/income_dashboard"
                title="Income Management"
                description="Monitor your income sources and cash flow."
                icon={FiTrendingUp}
              />
              <FeatureCard
                to="/Dashboard-Expenses"
                title="Expense Management"
                description="Review spending and understand your expenses."
                icon={FiCreditCard}
              />
              <FeatureCard
                to="/unlock"
                title="AI Budget Prediction"
                description="Explore AI-powered spending analysis and budget guidance."
                icon={FiZap}
                featured
              />
            </div>
          </section>

          <section className="dashboard-analytics">
            <div className="dashboard-analytics-grid">
              <article className="dashboard-panel dashboard-trend-panel">
                <div className="dashboard-panel-heading">
                  <div><h2>Income vs. expenses</h2><p>Your last six monthssss</p></div>
                  <span className="dashboard-panel-icon"><FiBarChart2 aria-hidden="true" /></span>
                </div>
                <div className="dashboard-chart-legend">
                  <span><i className="legend-income" /> Incomeee</span>
                  <span><i className="legend-expense" /> Expensesss</span>
                </div>
                {chartError ? (
                  <EmptyChart message={chartError} />
                ) : loading ? (
                  <div className="dashboard-chart-loading">Loading your financial historyyy…</div>
                ) : monthlyData.every((month) => month.income === 0 && month.expenses === 0) ? (
                  <EmptyChart message="Add income or expenses to see your monthly trends." />
                ) : (
                  <div className="dashboard-trend-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={monthlyData} margin={{ top: 8, right: 4, left: -20, bottom: 0 }} barGap={5}>
                        <CartesianGrid vertical={false} stroke="#edf1f4" strokeDasharray="4 4" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#8b98a9', fontSize: 11 }} dy={8} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#8b98a9', fontSize: 10 }} tickFormatter={(value) => value >= 1000 ? `${Math.round(value / 1000)}k` : value} />
                        <Tooltip
                          formatter={(value, name) => [formatCurrency(value), name === 'income' ? 'Income' : 'Expenses']}
                          contentStyle={{ border: '1px solid #e8edf1', borderRadius: 9, boxShadow: '0 8px 20px rgba(16,29,53,.08)', fontSize: 11 }}
                          cursor={{ fill: '#f5f8f6' }}
                        />
                        <Bar dataKey="income" fill="#16A36A" radius={[4, 4, 0, 0]} maxBarSize={22} />
                        <Bar dataKey="expenses" fill="#EF4444" radius={[4, 4, 0, 0]} maxBarSize={22} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </article>

              <article className="dashboard-panel dashboard-category-panel">
                <div className="dashboard-panel-heading">
                  <div><h2>Spending by category</h2><p>This month&apos;s expenses</p></div>
                  <span className="dashboard-panel-icon"><FiPieChart aria-hidden="true" /></span>
                </div>
                {errors.expenses ? (
                  <EmptyChart message={errors.expenses} />
                ) : loading ? (
                  <div className="dashboard-chart-loading">Loading your categories…</div>
                ) : summary.categories.length === 0 ? (
                  <EmptyChart message="No expense categories to show this month." />
                ) : (
                  <>
                    <div className="dashboard-category-chart">
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie data={summary.categories} dataKey="value" nameKey="name" innerRadius="58%" outerRadius="82%" paddingAngle={3} stroke="none">
                            {summary.categories.map((category, index) => (
                              <Cell key={category.name} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                            ))}
                          </Pie>
                          <Tooltip
                            formatter={(value) => formatCurrency(value)}
                            contentStyle={{ border: '1px solid #e8edf1', borderRadius: 9, fontSize: 11 }}
                          />
                        </PieChart>
                      </ResponsiveContainer>
                      <div className="dashboard-pie-total"><strong>{formatCurrency(summary.expenses || 0)}</strong><span>Total spent</span></div>
                    </div>
                    <div className="dashboard-category-legend">
                      {summary.categories.slice(0, 4).map((category, index) => (
                        <div key={category.name}>
                          <span><i style={{ backgroundColor: CATEGORY_COLORS[index % CATEGORY_COLORS.length] }} />{category.name}</span>
                          <strong>{formatCurrency(category.value)}</strong>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </article>
            </div>

            <div className="dashboard-detail-grid">
              <article className="dashboard-panel dashboard-budget-panel">
                <div className="dashboard-panel-heading">
                  <div><h2>Budget usage</h2><p>Compared with your monthly plan</p></div>
                  <Link to="/BudgetHome" className="dashboard-panel-action" aria-label="View budgets"><FiArrowRight /></Link>
                </div>
                {errors.budgets || errors.expenses ? (
                  <div className="dashboard-inline-error" role="status">{errors.budgets || errors.expenses}</div>
                ) : loading ? (
                  <div className="dashboard-chart-loading">Loading budget progress…</div>
                ) : summary.budgets === 0 ? (
                  <div className="dashboard-budget-empty">
                    <span><FiTarget aria-hidden="true" /></span>
                    <p>No budget has been set for this month.</p>
                    <Link to="/create-budget">Create a budget <FiArrowRight aria-hidden="true" /></Link>
                  </div>
                ) : (
                  <>
                    <div className="dashboard-budget-values">
                      <strong>{formatCurrency(summary.budgetSpent || 0)}</strong>
                      <span>of {formatCurrency(summary.budgets)}</span>
                    </div>
                    <div
                      className="dashboard-budget-track"
                      role="progressbar"
                      aria-label="Monthly budget used"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={Math.round(summary.budgetUsage)}
                    >
                      <span style={{ width: `${summary.budgetUsage}%` }} />
                    </div>
                    <div className="dashboard-budget-footer">
                      <span>{Math.round(summary.budgetUsage)}% of budget used</span>
                      <span className={summary.budgetSpent > summary.budgets ? 'budget-over' : ''}>
                        {summary.budgetSpent > summary.budgets
                          ? `${formatCurrency(summary.budgetSpent - summary.budgets)} over`
                          : `${formatCurrency(Math.max(summary.budgets - (summary.budgetSpent || 0), 0))} remaining`}
                      </span>
                    </div>
                  </>
                )}
              </article>

              <article className="dashboard-panel dashboard-transactions-panel">
                <div className="dashboard-panel-heading">
                  <div><h2>Recent transactions</h2><p>Your latest recorded activity</p></div>
                  <Link to="/Get-all-Expens" className="dashboard-panel-action" aria-label="View expense transactions"><FiArrowRight /></Link>
                </div>
                {errors.incomes || errors.expenses ? (
                  <div className="dashboard-inline-error" role="status">{errors.incomes || errors.expenses}</div>
                ) : loading ? (
                  <div className="dashboard-chart-loading">Loading recent activity…</div>
                ) : summary.transactions.length === 0 ? (
                  <div className="dashboard-transactions-empty">
                    <span><FiCreditCard aria-hidden="true" /></span>
                    <p>Your recorded transactions will appear here.</p>
                  </div>
                ) : (
                  <div className="dashboard-transaction-list">
                    {summary.transactions.map((transaction) => (
                      <div className="dashboard-transaction-row" key={transaction.id}>
                        <span className={`dashboard-transaction-icon transaction-icon-${transaction.kind}`}>
                          {transaction.kind === 'income'
                            ? <FiArrowDownRight aria-hidden="true" />
                            : <FiArrowUpRight aria-hidden="true" />}
                        </span>
                        <span className="dashboard-transaction-copy">
                          <strong>{transaction.title}</strong>
                          <small>{transaction.detail} · {dateFormatter.format(transaction.date)}</small>
                        </span>
                        <strong className={`dashboard-transaction-amount transaction-amount-${transaction.kind}`}>
                          {transaction.kind === 'income' ? '+' : '−'}{formatCurrency(transaction.amount)}
                        </strong>
                      </div>
                    ))}
                  </div>
                )}
              </article>
            </div>
          </section>

          <footer className="dashboard-footer">
            <span><FiCheck aria-hidden="true" /> Your dashboard reflects your recorded financial activity.</span>
            <Link to="/Dashboard-Expenses">Explore expenses <FiArrowRight aria-hidden="true" /></Link>
          </footer>
        </div>
      </main>
    </div>
  );
};

export default Welcome;
