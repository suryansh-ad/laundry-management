import React from 'react'
import { Routes, Route, Navigate, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Customers from './pages/Customers.jsx'
import Orders from './pages/Orders.jsx'
import Services from './pages/Services.jsx'
import Reports from './pages/Reports.jsx'
import { useTheme } from './hooks/useTheme.js'
import { AuthProvider, useAuth } from './context/AuthContext.jsx'
import Login from './pages/auth/Login.jsx'
import Register from './pages/auth/Register.jsx'
import CustomerPortal from './pages/CustomerPortal.jsx'

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  )
}

function AppShell() {
  useTheme()
  const { user } = useAuth()
  const location = useLocation()

  return (
    <>
      {!user ? (
        <main className="p-4 md:p-6 lg:p-8 max-w-md mx-auto w-full">
          <Routes>
            <Route path="/" element={<Navigate to="/auth/login" replace />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />
            <Route path="*" element={<Navigate to="/auth/login" state={{ from: location }} replace />} />
          </Routes>
        </main>
      ) : (
        <div className="min-h-screen flex">
          {user.role !== 'customer' && <Sidebar />}
          <div className="flex-1 flex flex-col">
            <Navbar />
            <main className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full">
              <Routes>
                <Route path="/" element={<RedirectByRole />} />
                <Route
                  path="/home"
                  element={
                    <RequireAuth allowed={['owner', 'staff', 'customer']}>
                      <HomeSwitch />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/customers"
                  element={
                    <RequireAuth allowed={['owner', 'staff']}>
                      <Customers />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/orders"
                  element={
                    <RequireAuth allowed={['owner', 'staff']}>
                      <Orders />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/services"
                  element={
                    <RequireAuth allowed={['owner', 'staff']}>
                      <Services />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/reports"
                  element={
                    <RequireAuth allowed={['owner', 'staff']}>
                      <Reports />
                    </RequireAuth>
                  }
                />
                <Route
                  path="/portal"
                  element={
                    <RequireAuth allowed={['customer']}>
                      <CustomerPortal />
                    </RequireAuth>
                  }
                />
                <Route path="*" element={<div>Not Found</div>} />
              </Routes>
            </main>
          </div>
        </div>
      )}
    </>
  )
}

function RedirectByRole() {
  const { user } = useAuth()
  if (!user) return <Navigate to="/auth/login" replace />
  return <Navigate to="/home" replace />
}

function RequireAuth({ children, allowed }) {
  const { user } = useAuth()
  if (!user) return <Navigate to="/auth/login" replace />
  if (allowed && !allowed.includes(user.role)) {
    return <Navigate to="/home" replace />
  }
  return children
}

function HomeSwitch() {
  const { user } = useAuth()
  if (user?.role === 'customer') {
    return <CustomerPortal />
  }
  return <Dashboard />
}


