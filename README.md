# Laundry Management (React)

A clean, professional Laundry Management SPA built with React functional components, React Router, and TailwindCSS (via CDN). Uses a single `src/db.js` file as a mock backend with LocalStorage persistence. Includes CRUD for Customers, Orders, and Services, a Dashboard, Reports, validation, status workflow, status filtering, dark mode toggle, and PDF invoice generation.

## Features
- React functional components + Hooks (`useState`, `useEffect`)
- React Router: Home, Customers, Orders, Services, Reports
- Reusable UI: Navbar, Sidebar, Button, Input, Select, Modal, Table, StatusBadge
- Mock backend: `src/db.js` (all data CRUD via this file)
- LocalStorage persistence with sample seed data
- Customers: add/search/edit/delete + per-customer order history
- Orders: create (customer, service, qty, date), update status (Pending → In-Progress → Completed → Delivered), filter by status, PDF invoice
- Services: list/add/edit/delete with price
- Dashboard & Reports: daily count, total revenue, status breakdown
- Dark/Light mode toggle

## Quick Start
1) Install
```bash
npm install
```
2) Run Dev Server
```bash
npm run dev
```
Vite will open the app on `http://localhost:5173`.

## Folder Structure
```
.
├─ index.html
├─ package.json
├─ vite.config.js
└─ src
   ├─ App.jsx
   ├─ main.jsx
   ├─ db.js                # mock backend: all data access lives here
   ├─ hooks
   │  └─ useTheme.js
   ├─ components
   │  ├─ Button.jsx
   │  ├─ Input.jsx
   │  ├─ Select.jsx
   │  ├─ Modal.jsx
   │  ├─ Table.jsx
   │  ├─ Navbar.jsx
   │  ├─ Sidebar.jsx
   │  └─ StatusBadge.jsx
   └─ pages
      ├─ Dashboard.jsx
      ├─ Customers.jsx
      ├─ Orders.jsx
      ├─ Services.jsx
      └─ Reports.jsx
```

## Notes
- TailwindCSS is loaded via CDN in `index.html` for zero-config styling.
- Data is seeded on first load if LocalStorage is empty. Clear your browser LocalStorage to reset.
- PDF invoices are generated with `jspdf`. Click "Invoice" on an order to download.

## Build
```bash
npm run build
npm run preview
```


