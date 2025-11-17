import React from 'react'
import { NavLink } from 'react-router-dom'
import Button from './Button.jsx'
import { toggleTheme } from '../hooks/useTheme.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Navbar() {
  const { user, logout } = useAuth()
  return (
    <header className="sticky top-0 z-40 border-b border-gray-200/70 dark:border-gray-800/70 bg-white/70 dark:bg-gray-900/60 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-2 font-semibold text-brand-700 dark:text-brand-300 text-xl">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-brand-600 text-white shadow-sm">🧺</span>
            <span className="hidden sm:inline">Laundry Manager</span>
          </span>
          {user && user.role !== 'customer' && (
            <nav className="hidden md:flex items-center gap-4 ml-6">
              {[
                { to: '/home', label: 'Home' },
                { to: '/customers', label: 'Customers' },
                { to: '/orders', label: 'Orders' },
                { to: '/services', label: 'Services' },
                { to: '/reports', label: 'Reports' }
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `relative text-base px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 dark:text-brand-300 font-semibold' : 'text-gray-700 dark:text-gray-300 hover:text-brand-700 dark:hover:text-brand-300'}`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>
          )}
          {user && user.role === 'customer' && (
            <nav className="hidden md:flex items-center gap-4 ml-6">
              <NavLink
                to="/home"
                className={({ isActive }) =>
                  `relative text-base px-2 py-1 rounded-md transition ${isActive ? 'text-brand-700 dark:text-brand-300 font-semibold' : 'text-gray-700 dark:text-gray-300 hover:text-brand-700 dark:hover:text-brand-300'}`
                }
              >
                Home
              </NavLink>
            </nav>
          )}
        </div>
        {user && (
          <div className="flex items-center gap-2">
            <span className="hidden md:inline-flex items-center px-2 py-1 rounded-full text-xs border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 capitalize">
              {user.role}
            </span>
            <Button variant="secondary" onClick={toggleTheme} aria-label="Toggle theme">🌓 Theme</Button>
            <Button variant="ghost" onClick={logout}>Logout</Button>
          </div>
        )}
      </div>
    </header>
  )
}


