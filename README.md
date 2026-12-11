# Nurse Patient-Care Evaluation System

A web app for a hospital's nursing department to evaluate each nurse's patient care every month and
compile the results up the chain: ward leader → branch head → head nurse → hospital executives.
It replaces paper evaluation forms, which piled up, got lost or damaged, and were easy to add up wrongly.

| | |
|---|---|
| **Role** | Developer, two-person school team (for Trang Hospital Medical Education Center) |
| **Period** | 2024 |
| **Users** | Ward leaders, branch heads, the head nurse, hospital executives and a system admin |
| **Stack** | Node.js · Express · MongoDB (Mongoose) · express-session · bcryptjs · HTML/CSS/JavaScript · Chart.js |
| **Award** | 🥉 Bronze Medal, AEII 2024 (Hong Kong) |

---

## Presentation

- [Project presentation (PDF)](readme.pdf)

---

## Features

### Roles

| Level | Account type | Can do |
|---|---|---|
| Nurse | (no login) | is evaluated |
| Ward Leader | `Personnel` (email) | evaluate their own nurses and view their results |
| Branch Head | `Observer` (login ID) | dashboard of the ward leaders and nurses assigned to them |
| Head Nurse / Executive | `Staff` with role `headnurse` / `executive` | dashboard of every ward |
| Admin | `Staff` with role `admin` | organisation tree, evaluation forms, positions, staff accounts |

### Evaluating
- A ward leader picks an evaluation form, picks a nurse, and marks each item as
  *Complete / Incomplete / Not practising*, with a comment.
- The result page shows the score, **pass/fail against the form's pass percentage**, a score per part,
  the items to improve, and the suggested development approach.

### Dashboards
- Pass-rate donut charts, a monthly line chart and a pass/fail bar chart, with filters.
- Each level only sees the wards and people below it.

### Administration
- Organisation tree: add, edit and delete branch heads, ward leaders and nurses, and assign wards.
- Evaluation forms: colour, items and pass percentage.
- Positions by years of experience, staff accounts, and changing your own username/password.

---

## Architecture

```mermaid
flowchart LR
    B[Browser<br/>HTML + JS + Chart.js] -- fetch / form POST --> E[Express server<br/>38 routes]
    E -- session + role check --> E
    E --> M[(MongoDB<br/>via Mongoose)]
```

- **Server-side sessions** (`express-session`) remember who is logged in. Every protected route goes through
  `requireRole(...)`, so a ward leader cannot call admin or dashboard endpoints by guessing the URL.
- **Passwords:** the browser sends an MD5 of the password, and the server stores **bcrypt(md5)**. Older records
  that stored the MD5 directly are accepted once and upgraded to bcrypt on that login, so existing users
  did not need a password reset.

### Data model (Mongoose)

| Model | Key fields |
|---|---|
| `Personnel` (ward leader) | name, email, password, wards |
| `Observer` (branch head) | name, login ID, password, assigned ward leaders |
| `Staff` | name, email, password, role (`admin` / `headnurse` / `executive`) |
| `Nurse` | name, ID, start date, ward leader, evaluation results |
| `Ward` (evaluation form) | name, colour, items, pass % |
| `Employee` (position) | name, years of experience |

---

## Engineering highlights

### 1. Role-based access for a five-level hierarchy
Every level sees a different slice of the same data. Access is enforced on the server with role middleware
rather than by hiding buttons in the UI, so the rules hold even if someone calls the API directly.

### 2. Password migration without a reset
The first version stored unsalted MD5 hashes. I moved storage to bcrypt and kept the old hashes working:
when a user logs in with an old hash, the server checks it, re-hashes it with bcrypt and saves it.
Every account was upgraded quietly, and no one had to choose a new password.

### 3. Data-driven forms
Evaluation criteria change from year to year, so forms are not hard-coded. The admin defines each form's
items and pass percentage, and scoring and pass/fail are computed from that.

---

## Run locally

```bash
cp .env.example .env      # set MONGO_URL, SESSION_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm start                 # http://localhost:3000
```

On first start, an admin account is created from `ADMIN_EMAIL` / `ADMIN_PASSWORD` if none exists.

### Project structure
```
app.js              Express server: sessions, role middleware, all routes
mongo.js            Mongoose schemas and models
public/             login, register, select form, evaluation form, results, nurse views
public/admin/       admin home (organisation tree), dashboard, positions, staff accounts
readme.pdf          project presentation
```

---

## Known limitations
- Scoring is 2 / 1 / 0 per item. The Ministry of Public Health criteria shown in the presentation are
  entered by the admin as form items rather than built in.
- Patients are stakeholders in the presentation but are not users of the system.

## What I learned
- Put permissions on the server. Hiding a button is not access control.
- A hierarchy looks simple on paper but needs careful queries, because each level has to see exactly the
  wards below it and nothing else.
- Data migrations work better when they happen gradually and invisibly than when they force every user to act.
