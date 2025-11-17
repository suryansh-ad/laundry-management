import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Sidebar() {
  const links = [
    { to: '/home', label: 'Home', icon: '🏠' },
    { to: '/customers', label: 'Customers', icon: '👤' },
    { to: '/orders', label: 'Orders', icon: '🧾' },
    { to: '/services', label: 'Services', icon: '🧴' },
    { to: '/reports', label: 'Reports', icon: '📊' }
  ]
  return (
    <aside className="hidden lg:flex lg:flex-col w-60 border-r border-gray-200/70 dark:border-gray-800/70 bg-white/70 dark:bg-gray-900/60 backdrop-blur">
      <div className="px-4 py-4 text-lg font-bold text-brand-700 dark:text-brand-300">LM</div>
      <nav className="flex-1 px-2 py-2 space-y-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg text-base transition border ${isActive ? 'border-brand-800 text-brand-700 dark:text-brand-300 bg-white dark:bg-gray-900' : 'border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800'}`
            }
          >
            <span>{link.icon}</span>
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}


