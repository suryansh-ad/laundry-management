import React from 'react'

const colorMap = {
  Pending: 'bg-yellow-50 text-yellow-800 ring-yellow-200 dark:bg-yellow-900/40 dark:text-yellow-200 dark:ring-yellow-800/60',
  'In-Progress': 'bg-blue-50 text-blue-800 ring-blue-200 dark:bg-blue-900/40 dark:text-blue-200 dark:ring-blue-800/60',
  Completed: 'bg-green-50 text-green-800 ring-green-200 dark:bg-green-900/40 dark:text-green-200 dark:ring-green-800/60',
  Delivered: 'bg-gray-100 text-gray-800 ring-gray-300 dark:bg-gray-700 dark:text-gray-100 dark:ring-gray-600'
}

export default function StatusBadge({ status }) {
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-1 text-xs rounded-full ring-1 ${colorMap[status] || 'bg-gray-100 text-gray-800 ring-gray-300'}`}>
      <span className="h-1.5 w-1.5 rounded-full bg-current"></span>
      {status}
    </span>
  )
}


