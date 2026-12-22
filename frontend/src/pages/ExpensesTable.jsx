import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  LuCalendarDays,
  LuChevronLeft,
  LuChevronRight,
  LuEye,
  LuFilterX,
  LuMenu,
  LuPencil,
  LuReceiptText,
  LuSearch,
  LuTrash2,
  LuWalletCards,
  LuX,
} from 'react-icons/lu';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ExepenseSidebar from '../Components/ExepenseSidebar';
import { listExpenses, removeExpense } from '../services/expensesApi';
import '../expenses-dashboard.css';
import '../expenses-records.css';

const currencyFormatter = new Intl.NumberFormat('en-LK', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const formatCurrency = (amount) => {
  const value = Number(amount);
  return Number.isFinite(value) ? `Rs. ${currencyFormatter.format(value)}` : '—';
};

const formatDate = (value) => {
  if (!value) return '—';
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleDateString('en-LK', { year: 'numeric', month: 'short', day: 'numeric' });
};

const ExpensesTable = () => {
  const [expenses, setExpenses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [deletingId, setDeletingId] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const loadExpenses = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const response = await listExpenses();
      if (!Array.isArray(response.data)) {
        throw new Error('Unexpected expense records response.');
      }
      setExpenses(response.data);
    } catch (fetchError) {
      console.error('Error loading expenses:', fetchError);
      setError('Expense records could not be loaded. Please try again.');
      toast.error('Failed to load expenses');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadExpenses();
  }, [loadExpenses]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this expense?')) return;

    setDeletingId(id);
    try {
      await removeExpense(id);
      setExpenses((currentExpenses) => currentExpenses.filter((expense) => expense._id !== id));
      toast.success('Expense deleted successfully');
    } catch (deleteError) {
      console.error('Error deleting expense:', deleteError);
      toast.error('Failed to delete expense');
    } finally {
      setDeletingId('');
    }
  };

  const categories = useMemo(
    () => [...new Set(expenses.map((expense) => expense.category).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [expenses]
  );

  const filteredExpenses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return expenses.filter((expense) => {
      const name = String(expense.name || '').toLowerCase();
      const description = String(expense.description || '').toLowerCase();
      const category = String(expense.category || '');
      const date = expense.date ? String(expense.date).slice(0, 10) : '';

      if (query && !name.includes(query) && !description.includes(query) && !category.toLowerCase().includes(query)) {
        return false;
      }
      if (categoryFilter && category !== categoryFilter) return false;
      if (dateFrom && (!date || date < dateFrom)) return false;
      if (dateTo && (!date || date > dateTo)) return false;
      return true;
    });
  }, [expenses, searchQuery, categoryFilter, dateFrom, dateTo]);

  const totalPages = Math.max(1, Math.ceil(filteredExpenses.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * pageSize;
  const pageExpenses = filteredExpenses.slice(pageStart, pageStart + pageSize);
  const firstRecord = filteredExpenses.length ? pageStart + 1 : 0;
  const lastRecord = Math.min(pageStart + pageSize, filteredExpenses.length);
  const totalAmount = expenses.reduce((total, expense) => {
    const amount = Number(expense.amount);
    return total + (Number.isFinite(amount) ? amount : 0);
  }, 0);
  const dateRangeInvalid = Boolean(dateFrom && dateTo && dateFrom > dateTo);

  const clearFilters = () => {
    setSearchQuery('');
    setCategoryFilter('');
    setDateFrom('');
    setDateTo('');
    setPage(1);
  };

  const updateFilter = (setter, value) => {
    setter(value);
    setPage(1);
  };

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
          aria-expanded={mobileMenuOpen}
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
        <div className="expenses-page records-page">
          <section className="expenses-heading records-heading">
            <div>
              <h1>All Expense Records</h1>
              <p>View, search, manage and monitor all your expense transactions.</p>
            </div>
          </section>

          <section className="records-summary" aria-label="Expense summaries">
            <article className="records-summary-card">
              <span className="records-summary-icon records-summary-icon-count" aria-hidden="true"><LuReceiptText /></span>
              <div>
                <p>Total Records</p>
                <strong>{isLoading || error ? '—' : expenses.length.toLocaleString('en-LK')}</strong>
              </div>
            </article>
            <article className="records-summary-card">
              <span className="records-summary-icon records-summary-icon-total" aria-hidden="true"><LuWalletCards /></span>
              <div>
                <p>Total Expenses</p>
                <strong>{isLoading || error ? '—' : formatCurrency(totalAmount)}</strong>
              </div>
            </article>
          </section>

          <section className="records-filter-card" aria-label="Search and filter expense records">
            <div className="records-filter-heading">
              <div>
                <h2>Search &amp; filters</h2>
                <p>Find a transaction by name, category or date.</p>
              </div>
              <button type="button" className="records-clear-filters" onClick={clearFilters}>
                <LuFilterX aria-hidden="true" />
                Clear filters
              </button>
            </div>

            <div className="records-filter-grid">
              <label className="records-search-field">
                <span className="records-sr-only">Search by expense name or category</span>
                <LuSearch aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => updateFilter(setSearchQuery, event.target.value)}
                  placeholder="Search by name or category"
                />
              </label>

              <label className="records-filter-control">
                <span>Category</span>
                <select
                  value={categoryFilter}
                  onChange={(event) => updateFilter(setCategoryFilter, event.target.value)}
                >
                  <option value="">All categories</option>
                  {categories.map((category) => <option key={category} value={category}>{category}</option>)}
                </select>
              </label>

              <label className="records-filter-control">
                <span>From</span>
                <span className="records-date-control">
                  <LuCalendarDays aria-hidden="true" />
                  <input
                    type="date"
                    value={dateFrom}
                    max={dateTo || undefined}
                    onChange={(event) => updateFilter(setDateFrom, event.target.value)}
                    aria-label="Start date"
                  />
                </span>
              </label>

              <label className="records-filter-control">
                <span>To</span>
                <span className="records-date-control">
                  <LuCalendarDays aria-hidden="true" />
                  <input
                    type="date"
                    value={dateTo}
                    min={dateFrom || undefined}
                    onChange={(event) => updateFilter(setDateTo, event.target.value)}
                    aria-label="End date"
                  />
                </span>
              </label>
            </div>
            {dateRangeInvalid && <p className="records-filter-error" role="alert">The start date must be on or before the end date.</p>}
          </section>

          <section className="records-table-card" aria-label="All expense records">
            <div className="records-table-heading">
              <div>
                <h2>Transactions</h2>
                <p>{filteredExpenses.length.toLocaleString('en-LK')} matching records</p>
              </div>
            </div>

            {error ? (
              <div className="records-state" role="alert">
                <p>{error}</p>
                <button type="button" onClick={loadExpenses}>Try again</button>
              </div>
            ) : isLoading ? (
              <div className="records-state" role="status">
                <span className="records-spinner" aria-hidden="true" />
                Loading expense records…
              </div>
            ) : (
              <>
                <div className="records-table-scroll">
                  <table className="records-table">
                    <caption className="records-sr-only">Expense transactions</caption>
                    <thead>
                      <tr>
                        <th scope="col">Description</th>
                        <th scope="col">Category</th>
                        <th scope="col">Amount (LKR)</th>
                        <th scope="col">Transaction Date</th>
                        <th scope="col">Responsible Person</th>
                        <th scope="col">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageExpenses.length ? pageExpenses.map((expense, index) => (
                        <tr key={expense._id || `${expense.name}-${pageStart + index}`}>
                          <td>
                            <div className="records-description">
                              <strong>{expense.description || expense.name || 'Expense'}</strong>
                              {expense.description && expense.name && expense.description !== expense.name && (
                                <span>{expense.name}</span>
                              )}
                            </div>
                          </td>
                          <td><span className="records-category">{expense.category || 'Uncategorized'}</span></td>
                          <td className="records-amount">{formatCurrency(expense.amount)}</td>
                          <td className="records-date">{formatDate(expense.date)}</td>
                          <td>{expense.responsiblePerson || '—'}</td>
                          <td>
                            <div className="records-actions">
                              <Link
                                to={`/updateexpenses/${expense._id}`}
                                className="records-action records-action-edit"
                                title="Edit expense"
                                aria-label={`Edit ${expense.name || 'expense'}`}
                              >
                                <LuPencil aria-hidden="true" />
                              </Link>
                              <Link
                                to={`/single-expence/${expense._id}`}
                                className="records-action records-action-view"
                                title="View expense"
                                aria-label={`View ${expense.name || 'expense'}`}
                              >
                                <LuEye aria-hidden="true" />
                              </Link>
                              <button
                                type="button"
                                className="records-action records-action-delete"
                                title="Delete expense"
                                aria-label={`Delete ${expense.name || 'expense'}`}
                                onClick={() => handleDelete(expense._id)}
                                disabled={Boolean(deletingId)}
                              >
                                {deletingId === expense._id
                                  ? <span className="records-action-spinner" aria-hidden="true" />
                                  : <LuTrash2 aria-hidden="true" />}
                              </button>
                            </div>
                          </td>
                        </tr>
                      )) : (
                        <tr>
                          <td className="records-empty-cell" colSpan="6">
                            {expenses.length ? 'No expenses match these filters.' : 'No expense records yet.'}
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>

                <div className="records-pagination">
                  <p>
                    Showing <strong>{firstRecord}–{lastRecord}</strong> of <strong>{filteredExpenses.length}</strong>
                    {' '}records <span>({expenses.length} total)</span>
                  </p>
                  <div className="records-pagination-controls">
                    <label>
                      <span>Rows per page</span>
                      <select
                        value={pageSize}
                        onChange={(event) => {
                          setPageSize(Number(event.target.value));
                          setPage(1);
                        }}
                      >
                        <option value="10">10</option>
                        <option value="25">25</option>
                        <option value="50">50</option>
                      </select>
                    </label>
                    <span className="records-page-indicator">Page {currentPage} of {totalPages}</span>
                    <button
                      type="button"
                      aria-label="Previous page"
                      onClick={() => setPage(Math.max(1, currentPage - 1))}
                      disabled={currentPage <= 1}
                    >
                      <LuChevronLeft aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      aria-label="Next page"
                      onClick={() => setPage((current) => Math.min(totalPages, current + 1))}
                      disabled={currentPage >= totalPages}
                    >
                      <LuChevronRight aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </section>
        </div>
      </main>

      <ToastContainer
        position="top-center"
        autoClose={4000}
        hideProgressBar
        closeButton={false}
      />
    </div>
  );
};

export default ExpensesTable;
