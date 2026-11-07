import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Welcome from "./pages/Welcome";
import ExpensesDash from "./pages/ExpensesDash";
import AAddExps from "./pages/AAddExps";
import ExpensesTable from "./pages/ExpensesTable.jsx";
import UpdateExpenses from "./pages/UpdateExpenses.jsx";
import ViewSingleexpense from "./pages/ViewSingleexpense.jsx";
import ReportExpences from "./pages/ReportExpences.jsx";
import BudgetPage from "./pages/BudgetPage.jsx";
import CreateBudget from "./pages/CreateBudget.jsx";
import UpdateBudget from "./pages/UpdateBudget.jsx";
import IncomeList from "./pages/IncomeList.jsx";
import IncomeForm from "./pages/IncomeForm.jsx";
import IncomeReports from "./pages/IncomeReports.jsx";
import IncomeDashboard from "./pages/IncomeDashboard.jsx";


import Ai from "./pages/ai/ai.jsx";
import Ui from "./pages/ai/unlock.jsx";
import Register from "./pages/Register.jsx";

import { ProtectedRoute, AdminRoute } from "./Components/RouteGuards.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import AdminUsers from "./pages/admin/AdminUsers.jsx";
import AdminManagement from "./pages/admin/AdminManagement.jsx";
import AdminReports from "./pages/admin/AdminReports.jsx";
import AdminUnavailable from "./pages/admin/AdminUnavailable.jsx";


export default function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public pages */}
        <Route path="/" element={<Home />}></Route>
        <Route path="/Login" element={<Login />}></Route>
        <Route path="/Userregister" element={<Register />}></Route>

        {/* USER PART: any logged-in user (admins too)............................................................ */}
        <Route element={<ProtectedRoute />}>

          {/* Expenses routes............................................................................................................ */}
          <Route path="/Dashboard" element={<Welcome />}></Route>
          <Route path="/Dashboard-Expenses" element={<ExpensesDash />}></Route>
          <Route path="/Add-Expenses" element={<AAddExps />}></Route>
          <Route path="/Get-all-Expens" element={<ExpensesTable />}></Route>
          <Route path="/updateexpenses/:id" element={<UpdateExpenses />}></Route>
          <Route path="/single-expence/:id" element={<ViewSingleexpense />}></Route>
          <Route path="/reportExpences" element={<ReportExpences />}></Route>

          {/* Budget Routes................................................................................................................ */}
          <Route element={<BudgetPage />} path="/BudgetHome" />
          <Route element={<CreateBudget />} path="/create-budget" />
          <Route element={<UpdateBudget />} path="/edit-budget/:id" />

          {/* Income Routes................................................................................................................. */}
          <Route path="/income_list" element={<IncomeList />}></Route>
          <Route path="/income_form" element={<IncomeForm />}></Route>
          <Route path="/income_dashboard" element={<IncomeDashboard />}></Route>
          <Route path="/income_reports" element={<IncomeReports />}></Route>

          {/* AI */}
          <Route path="/ai" element={<Ai />}></Route>
          <Route path="/unlock" element={<Ui />}></Route>

        </Route>

        {/* ADMIN PART: admins only....................................................................................... */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="users" element={<AdminUsers />} />
            <Route path="reports" element={<AdminReports />} />
            <Route path="categories" element={
              <AdminUnavailable
                title="Category management"
                description="Categories are currently stored as values on individual financial records. The backend does not provide shared category listing or category create, edit, and delete endpoints."
                endpoint="GET/POST/PATCH/DELETE /api/admin/categories"
              />
            } />
            <Route path="management" element={<AdminManagement />} />
            <Route path="activity" element={
              <AdminUnavailable
                title="Security & activity logs"
                description="The backend records administrator audit events, but does not expose a protected endpoint to list them. Login activity is not currently recorded as an event stream."
                endpoint="GET /api/admin/audit-logs"
              />
            } />
            <Route path="settings" element={
              <AdminUnavailable
                title="Settings"
                description="No administrator settings API is currently provided. System-wide settings are not editable from this page."
                endpoint="GET/PATCH /api/admin/settings"
              />
            } />
          </Route>
        </Route>

      </Routes>

    </BrowserRouter>
  );
}
