import React, { useEffect, useState } from 'react'
import { dailyOrderCount, statusCounts, totalRevenue, listOrders } from '../db.js'
import Table from '../components/Table.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

export default function Dashboard() {
  const [metrics, setMetrics] = useState({ daily: 0, revenue: 0, statuses: {} })
  const [recent, setRecent] = useState([])

  useEffect(() => {
    setMetrics({
      daily: dailyOrderCount(),
      revenue: totalRevenue(),
      statuses: statusCounts()
    })
    const all = listOrders()
    setRecent(all.slice(-5).reverse())
  }, [])

  const columns = [
    { key: 'id', title: 'Order ID', dataIndex: 'id' },
    { key: 'customerId', title: 'Customer', dataIndex: 'customerId' },
    { key: 'serviceId', title: 'Service', dataIndex: 'serviceId' },
    { key: 'qty', title: 'Qty', dataIndex: 'qty' },
    { key: 'date', title: 'Date', dataIndex: 'date' },
    { key: 'status', title: 'Status', dataIndex: 'status', render: (val) => <StatusBadge status={val} /> }
  ]

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Today's Orders" value={metrics.daily} icon="📦" gradient="from-indigo-500 to-indigo-600" />
        <StatCard title="Total Revenue" value={`$${metrics.revenue.toFixed(2)}`} icon="💰" gradient="from-emerald-500 to-emerald-600" />
        <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 backdrop-blur p-4">
          <h3 className="font-medium mb-2">Statuses</h3>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <MetricItem label="Pending" value={metrics.statuses.Pending || 0} />
            <MetricItem label="In-Progress" value={metrics.statuses['In-Progress'] || 0} />
            <MetricItem label="Completed" value={metrics.statuses.Completed || 0} />
            <MetricItem label="Delivered" value={metrics.statuses.Delivered || 0} />
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-3">Recent Orders</h2>
        <Table columns={columns} data={recent} />
      </div>
    </div>
  )
}

function StatCard({ title, value, icon, gradient = 'from-brand-500 to-brand-700' }) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 backdrop-blur p-4 flex items-center gap-4">
      <div className={`h-12 w-12 rounded-lg bg-gradient-to-br ${gradient} text-white flex items-center justify-center text-xl shadow`}>{icon}</div>
      <div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
        <div className="text-2xl font-semibold mt-0.5">{value}</div>
      </div>
    </div>
  )
}

function MetricItem({ label, value }) {
  return (
    <div className="flex items-center justify-between rounded-md bg-gray-50 dark:bg-gray-900 px-3 py-2">
      <span>{label}</span>
      <span className="font-semibold">{value}</span>
    </div>
  )
}


