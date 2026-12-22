import React, { useRef, useState } from 'react';
import {
  LuCalendarDays,
  LuChevronDown,
  LuFlaskConical,
  LuMegaphone,
  LuMenu,
  LuReceiptText,
  LuSave,
  LuTrendingUp,
  LuX,
} from 'react-icons/lu';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ExepenseSidebar from '../Components/ExepenseSidebar';
import { createExpense } from '../services/expensesApi';
import '../expenses-dashboard.css';
import '../add-expense.css';

const categories = [
  { value: 'Marketing and Advertising', icon: LuMegaphone },
  { value: 'Research & Development', icon: LuFlaskConical },
  { value: 'Sales and Distribution', icon: LuTrendingUp },
];

const quickAmounts = ['500', '1000', '1500', '2000', '5000'];

const getTodayDate = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const createEmptyForm = () => ({
  name: '',
  description: '',
  category: '',
  amount: '',
  date: getTodayDate(),
  responsiblePerson: '',
  notes: '',
  phone: '',
});

const AAddExps = () => {
  const [formdata, setFormdata] = useState(createEmptyForm);
  const [categoryError, setCategoryError] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const dateInputRef = useRef(null);
  const additionalDetailsRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'amount' && isNaN(value)) {
      toast.error('Amount must be a numeric value.');
      return;
    }

    if ((name === 'name' || name === 'responsiblePerson') && /[^a-zA-Z\s]/.test(value)) {
      toast.error('Name fields may only include letters and spaces.');
      return;
    }

    if (name === 'phone' && !/^\d*$/.test(value)) {
      toast.error('Contact number must contain only digits.');
      return;
    }

    setFormdata((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formdata.category) {
      setCategoryError('Select an expense category.');
      document.querySelector('.add-expense-category-card')?.focus();
      return;
    }

    const requiredFields = [
      { name: 'name', label: 'Expense name', id: 'expense-name' },
      { name: 'amount', label: 'Amount', id: 'expense-amount' },
      { name: 'date', label: 'Date', id: 'expense-date' },
      { name: 'responsiblePerson', label: 'Responsible person', id: 'expense-responsible-person' },
      { name: 'phone', label: 'Phone number', id: 'expense-phone' },
      { name: 'notes', label: 'Notes', id: 'expense-notes' },
    ];
    const missingField = requiredFields.find(({ name }) => !formdata[name]);
    if (missingField) {
      if (['responsiblePerson', 'phone', 'notes'].includes(missingField.name)) {
        if (additionalDetailsRef.current) additionalDetailsRef.current.open = true;
      }
      toast.error(`${missingField.label} is required.`);
      window.requestAnimationFrame(() => document.getElementById(missingField.id)?.focus());
      return;
    }

    if (Number(formdata.amount) <= 0) {
      toast.error('Amount must be greater than zero.');
      document.getElementById('expense-amount')?.focus();
      return;
    }

    if (formdata.phone.length !== 10) {
      toast.error('Contact number must be exactly 10 digits.');
      if (additionalDetailsRef.current) additionalDetailsRef.current.open = true;
      window.requestAnimationFrame(() => document.getElementById('expense-phone')?.focus());
      return;
    }

    if (isSubmitting) return;
    setIsSubmitting(true);

    try {
      const response = await createExpense(formdata);
      console.log(response.data);
      toast.success('Expense record submitted successfully.');
      setFormdata(createEmptyForm());
      setCategoryError('');
      if (additionalDetailsRef.current) additionalDetailsRef.current.open = true;
    } catch (error) {
      console.error('Error adding Expenses:', error);
      if (error.response && error.response.status === 400) {
        toast.error('Failed to add expenses');
      } else {
        toast.error('Failed to add expenses');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFormdata(createEmptyForm());
    setCategoryError('');
    if (additionalDetailsRef.current) additionalDetailsRef.current.open = true;
  };

  const openDatePicker = () => {
    if (typeof dateInputRef.current?.showPicker === 'function') {
      dateInputRef.current.showPicker();
    } else {
      dateInputRef.current?.focus();
    }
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
        <div className="expenses-page add-expense-page">
          <section className="add-expense-card" aria-labelledby="add-expense-title">
            <header className="add-expense-heading">
              <span className="add-expense-heading-icon" aria-hidden="true"><LuReceiptText /></span>
              <div>
                <h1 id="add-expense-title">Quick Add Expense</h1>
                <p>Capture a new expense in a few simple steps.</p>
              </div>
            </header>

            <form className="add-expense-form" onSubmit={handleSubmit} noValidate>
              <fieldset className="add-expense-fieldset">
                <legend className="add-expense-label">Category <span aria-hidden="true">*</span></legend>
                <div className="add-expense-category-grid" role="group" aria-describedby={categoryError ? 'expense-category-error' : undefined}>
                  {categories.map(({ value, icon: Icon }) => {
                    const selected = formdata.category === value;
                    return (
                      <button
                        key={value}
                        type="button"
                        className={`add-expense-category-card${selected ? ' add-expense-category-card-selected' : ''}`}
                        aria-pressed={selected}
                        onClick={() => {
                          setFormdata((prevState) => ({ ...prevState, category: value }));
                          setCategoryError('');
                        }}
                      >
                        <Icon aria-hidden="true" />
                        <span>{value}</span>
                      </button>
                    );
                  })}
                </div>
                {categoryError && <p className="add-expense-field-error" id="expense-category-error" role="alert">{categoryError}</p>}
              </fieldset>

              <div className="add-expense-amount-section">
                <label className="add-expense-label" htmlFor="expense-amount">Amount <span aria-hidden="true">*</span></label>
                <div className="add-expense-amount-input">
                  <span aria-hidden="true">Rs.</span>
                  <input
                    id="expense-amount"
                    type="number"
                    name="amount"
                    value={formdata.amount}
                    onChange={handleChange}
                    placeholder="0.00"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    required
                  />
                </div>
                <div className="add-expense-quick-amounts" aria-label="Quick amount">
                  {quickAmounts.map((amount) => (
                    <button
                      key={amount}
                      type="button"
                      className={`add-expense-quick-amount${formdata.amount === amount ? ' add-expense-quick-amount-selected' : ''}`}
                      aria-pressed={formdata.amount === amount}
                      onClick={() => setFormdata((prevState) => ({ ...prevState, amount }))}
                    >
                      Rs. {Number(amount).toLocaleString('en-LK')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="add-expense-primary-fields">
                <div className="add-expense-field">
                  <label htmlFor="expense-name">Expense Name <span aria-hidden="true">*</span></label>
                  <input
                    id="expense-name"
                    type="text"
                    name="name"
                    value={formdata.name}
                    onChange={handleChange}
                    placeholder="What was this expense for?"
                    autoComplete="off"
                    required
                  />
                </div>

                <div className="add-expense-field">
                  <label htmlFor="expense-date">Date <span aria-hidden="true">*</span></label>
                  <div className="add-expense-date-input">
                    <LuCalendarDays aria-hidden="true" />
                    <input
                      ref={dateInputRef}
                      id="expense-date"
                      type="date"
                      name="date"
                      value={formdata.date}
                      onChange={handleChange}
                      required
                    />
                    <button type="button" onClick={openDatePicker} aria-label="Open calendar">
                      <LuCalendarDays aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="add-expense-field add-expense-field-wide">
                  <label htmlFor="expense-description">Description</label>
                  <input
                    id="expense-description"
                    type="text"
                    name="description"
                    value={formdata.description}
                    onChange={handleChange}
                    placeholder="e.g., Lunch with friends..."
                  />
                </div>
              </div>

              <details
                ref={additionalDetailsRef}
                className="add-expense-details"
                open
              >
                <summary>
                  <span>Additional Details</span>
                  <LuChevronDown aria-hidden="true" />
                </summary>
                <div className="add-expense-details-grid">
                  <div className="add-expense-field">
                    <label htmlFor="expense-responsible-person">Responsible Person <span aria-hidden="true">*</span></label>
                    <input
                      id="expense-responsible-person"
                      type="text"
                      name="responsiblePerson"
                      value={formdata.responsiblePerson}
                      onChange={handleChange}
                      placeholder="Enter person's name"
                      autoComplete="name"
                      required
                    />
                  </div>

                  <div className="add-expense-field">
                    <label htmlFor="expense-phone">Phone Number <span aria-hidden="true">*</span></label>
                    <input
                      id="expense-phone"
                      type="tel"
                      name="phone"
                      value={formdata.phone}
                      onChange={handleChange}
                      placeholder="Enter phone number"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                    />
                  </div>

                  <div className="add-expense-field add-expense-field-wide">
                    <label htmlFor="expense-notes">Notes <span aria-hidden="true">*</span></label>
                    <textarea
                      id="expense-notes"
                      name="notes"
                      value={formdata.notes}
                      onChange={handleChange}
                      placeholder="Additional information..."
                      rows="3"
                      required
                    />
                  </div>
                </div>
              </details>

              <div className="add-expense-actions">
                <button
                  type="button"
                  className="add-expense-reset-button"
                  onClick={handleReset}
                  disabled={isSubmitting}
                >
                  Clear Form
                </button>
                <button
                  type="submit"
                  className="add-expense-submit-button"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? <span className="add-expense-spinner" aria-hidden="true" /> : <LuSave aria-hidden="true" />}
                  {isSubmitting ? 'Saving expense…' : 'Save Expense'}
                </button>
              </div>
            </form>
          </section>
        </div>
      </main>

      <ToastContainer
        position="top-center"
        autoClose={5000}
        hideProgressBar
        closeButton={false}
        toastClassName="custom-toast"
      />
    </div>
  );
};

export default AAddExps;
