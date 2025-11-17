import React from 'react'

export default function Table({ columns, data, rowKey = 'id', emptyText = 'No data' }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50/80 dark:bg-gray-900/80 sticky top-0 backdrop-blur-sm">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wide text-gray-500 dark:text-gray-400">
                {col.title}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700 bg-white dark:bg-gray-800">
          {data.length === 0 && (
            <tr>
              <td className="px-4 py-3 text-sm" colSpan={columns.length}>{emptyText}</td>
            </tr>
          )}
          {data.map((row, idx) => (
            <tr key={row[rowKey]} className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 ${idx % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-50/40 dark:bg-gray-900/40'}`}>
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-sm">
                  {col.render ? col.render(row[col.dataIndex], row) : row[col.dataIndex]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


