import React, { useEffect, useState } from 'react'
import { dailyOrderCount, listOrders, statusCounts, totalRevenue } from '../db.js'
import Table from '../components/Table.jsx'
import StatusBadge from '../components/StatusBadge.jsx'

export default function Reports() {
  const [metrics, setMetrics] = useState({ daily: 0, revenue: 0, statuses: {} })
  const [orders, setOrders] = useState([])

  useEffect(() => {
    setMetrics({
      daily: dailyOrderCount(),
      revenue: totalRevenue(),
      statuses: statusCounts()
    })
    setOrders(listOrders())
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
      <h1 className="text-2xl font-semibold">Reports</h1>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Stat title="Today's Orders" value={metrics.daily} icon="📦" />
        <Stat title="Total Revenue" value={`$${metrics.revenue.toFixed(2)}`} icon="💰" />
        <Stat title="Pending" value={metrics.statuses.Pending || 0} icon="⏳" />
        <Stat title="Completed" value={metrics.statuses.Completed || 0} icon="✅" />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-2">All Orders</h2>
        <Table columns={columns} data={orders} />
      </div>
    </div>
  )
}

function Stat({ title, value, icon }) {
  return (
    <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 backdrop-blur p-4 flex items-center gap-4">
      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 text-white flex items-center justify-center text-xl shadow">{icon}</div>
      <div>
        <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
        <div className="text-2xl font-semibold mt-0.5">{value}</div>
      </div>
    </div>
  )
}


