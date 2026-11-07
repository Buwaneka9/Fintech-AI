# 💰 Fintech Finance Application

A modern Fintech application built using the **MERN Stack** (MongoDB, Express.js, React.js, Node.js), designed to help users manage their **expenses, budgets, income**, and gain insights through **AI-powered budget predictions**.

---

## 🚀 Features

### 🔸 Expense Management
- Add, update, delete daily expense entries.
- Categorize expenses (e.g., food, transport, utilities).
- Visualize expenses through **pie charts and bar charts**.
- Export expense reports as **PDF** and **Excel**.

### 🔸 Budget Management
- Set monthly or custom budgets.
- Track real-time budget consumption.
- Alerts when expenses exceed allocated budgets.

### 🔸 Income Management
- Record multiple income streams.
- View total income by date, category, or source.
- Integrate with budget planning tools.

### 🔸 Fintech AI – Budget Prediction
- Uses AI models to analyze past income and expenses.
- Predicts optimal budget allocations.
- Offers insights on future savings and spending patterns.

---

## 🛠️ Tech Stack

- **Frontend**: React.js, Chart.js, React Toastify, Axios
- **Backend**: Node.js, Express.js
- **Database**: MongoDB with Mongoose
- **AI Integration**: Python AI model connected via REST API
- **Authentication**: JWT & bcrypt
- **Hosting**: 
  - Frontend: Vercel
  - Backend: Render

---

## 🔐 Registration and Administrator Accounts

Public registration always creates a `user`; a role supplied by the client
cannot grant administrator access. The registration page also offers an
Administrator account option, which requires a valid, single-use invitation.
Invitation codes expire after 24 hours; MongoDB stores only their SHA-256 hashes.

### Create the first administrator

Set these variables in the backend environment (for local setup, `backend/.env`):

```env
MONGO=your_mongodb_connection_string
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=use-a-unique-secret-at-least-8-characters
ADMIN_NAME=Administrator
```

From the `backend` directory, run `npm run create-admin` once. The script hashes
the password using the existing bcrypt system and marks the initial account.
It refuses to modify an existing account and cannot bootstrap another admin once
an administrator exists. Do not commit the environment file or share its
credentials. Remove the bootstrap credentials from the environment after setup.

### Invite another administrator

Sign in as an administrator and send an authenticated request to
`POST /api/admin/generate-invitation`. The response contains the invitation code
once; share it with the intended administrator through a secure channel. The
recipient selects Administrator on the registration page and enters the code.
The backend validates and atomically redeems it, so it cannot be used twice.
Unused invitations can be revoked using `DELETE /api/admin/invitations/:id`;
`GET /api/admin/invitations` lists their status and expiry without exposing
codes or hashes.

### Administrator API

All `/api/admin` endpoints require a valid bearer JWT and the user's current
database role to be `admin`; normal users receive HTTP 403.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/admin/generate-invitation` | Create an invitation code |
| GET | `/api/admin/invitations` | List invitation status |
| DELETE | `/api/admin/invitations/:id` | Revoke an unused invitation |
| GET | `/api/admin/users` | List registered users |
| GET | `/api/admin/dashboard` | Dashboard statistics |
| GET | `/api/admin/reports` | Aggregate financial totals |

Important admin actions are recorded in the `AdminAuditLog` collection.
Authentication and invitation endpoints have request limits. The current rate
limiter is in-memory and per backend process; use a shared store when deploying
multiple backend replicas or when limits must survive restarts.

---

## 📊 Screenshots (Add Yours)
- Dashboard with summary
- Expense charts (Pie & Bar)
- Budget tracker
- AI prediction output

---

## 📁 Folder Structure
