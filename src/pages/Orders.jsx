import React, { useEffect, useMemo, useState } from 'react'
import {
  addOrder,
  deleteOrder,
  getCustomerById,
  getServiceById,
  listCustomers,
  listOrders,
  listServices,
  nextOrderStatus,
  previousOrderStatus,
  updateOrder,
  calculateOrderAmount
} from '../db.js'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import Select from '../components/Select.jsx'
import Modal from '../components/Modal.jsx'
import Table from '../components/Table.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { jsPDF } from 'jspdf'

const emptyForm = {
  customerId: '',
  serviceId: '',
  qty: 1,
  date: new Date().toISOString().slice(0, 10),
  status: 'Pending'
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [customers, setCustomers] = useState([])
  const [services, setServices] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [filterStatus, setFilterStatus] = useState('')

  function refresh() {
    setOrders(listOrders(filterStatus))
    setCustomers(listCustomers())
    setServices(listServices())
  }

  useEffect(() => {
    refresh()
  }, [filterStatus])

  function validate(values) {
    const errs = {}
    if (!values.customerId) errs.customerId = 'Customer is required'
    if (!values.serviceId) errs.serviceId = 'Service is required'
    if (!values.qty || Number(values.qty) <= 0) errs.qty = 'Quantity must be > 0'
    if (!values.date) errs.date = 'Date is required'
    return errs
  }

  function openAdd() {
    setForm({ ...emptyForm, customerId: customers[0]?.id || '', serviceId: services[0]?.id || '' })
    setErrors({})
    setModalOpen(true)
  }

  function onSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    addOrder({ ...form, qty: Number(form.qty) })
    setModalOpen(false)
    refresh()
  }

  function onAdvanceStatus(order) {
    const next = nextOrderStatus(order.status)
    if (next !== order.status) {
      updateOrder(order.id, { status: next })
      refresh()
    }
  }

  function onBackStatus(order) {
    const prev = previousOrderStatus(order.status)
    if (prev !== order.status) {
      updateOrder(order.id, { status: prev })
      refresh()
    }
  }

  function onDelete(id) {
    if (!confirm('Delete this order?')) return
    deleteOrder(id)
    refresh()
  }

  function generateInvoice(order) {
    const customer = getCustomerById(order.customerId)
    const service = getServiceById(order.serviceId)
    const amount = calculateOrderAmount(order)
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.text('Laundry Invoice', 20, 20)
    doc.setFontSize(12)
    doc.text(`Invoice ID: ${order.id}`, 20, 30)
    doc.text(`Date: ${order.date}`, 20, 38)
    doc.text(`Customer: ${customer?.name || order.customerId}`, 20, 46)
    doc.text(`Service: ${service?.name || order.serviceId}`, 20, 54)
    doc.text(`Quantity: ${order.qty}`, 20, 62)
    doc.text(`Status: ${order.status}`, 20, 70)
    doc.text(`Unit Price: $${Number(service?.price || 0).toFixed(2)}`, 20, 78)
    doc.text(`Total: $${amount.toFixed(2)}`, 20, 86)
    doc.save(`${order.id}.pdf`)
  }

  const columns = useMemo(() => [
    { key: 'id', title: 'Order ID', dataIndex: 'id' },
    {
      key: 'customer',
      title: 'Customer',
      dataIndex: 'customerId',
      render: (v) => getCustomerById(v)?.name || v
    },
    {
      key: 'service',
      title: 'Service',
      dataIndex: 'serviceId',
      render: (v) => getServiceById(v)?.name || v
    },
    { key: 'qty', title: 'Qty', dataIndex: 'qty' },
    { key: 'date', title: 'Date', dataIndex: 'date' },
    {
      key: 'amount',
      title: 'Amount',
      dataIndex: 'id',
      render: (_, row) => `$${calculateOrderAmount(row).toFixed(2)}`
    },
    {
      key: 'status',
      title: 'Status',
      dataIndex: 'status',
      render: (v) => <StatusBadge status={v} />
    },
    {
      key: 'actions',
      title: 'Actions',
      dataIndex: 'id',
      render: (_, row) => (
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={() => onBackStatus(row)} disabled={row.status === 'Pending'}>Back</Button>
          <Button variant="secondary" onClick={() => onAdvanceStatus(row)}>Advance</Button>
          <Button onClick={() => generateInvoice(row)}>Invoice</Button>
          <Button variant="danger" onClick={() => onDelete(row.id)}>Delete</Button>
        </div>
      )
    }
  ], [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Orders</h1>
        <div className="flex items-center gap-2">
          <Select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            options={[
              { value: '', label: 'All Statuses' },
              { value: 'Pending', label: 'Pending' },
              { value: 'In-Progress', label: 'In-Progress' },
              { value: 'Completed', label: 'Completed' },
              { value: 'Delivered', label: 'Delivered' }
            ]}
          />
          <Button onClick={openAdd}>New Order</Button>
        </div>
      </div>
      <Table columns={columns} data={orders} rowKey="id" />

      <Modal
        open={modalOpen}
        title="Create Order"
        onClose={() => setModalOpen(false)}
        actions={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={onSubmit}>Create</Button>
          </>
        }
      >
        <form onSubmit={onSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <Select
            label="Customer"
            value={form.customerId}
            onChange={(e) => setForm({ ...form, customerId: e.target.value })}
            options={[{ value: '', label: 'Select customer' }, ...customers.map((c) => ({ value: c.id, label: c.name }))]}
          />
          {errors.customerId && <span className="text-xs text-red-600">{errors.customerId}</span>}
          <Select
            label="Service"
            value={form.serviceId}
            onChange={(e) => setForm({ ...form, serviceId: e.target.value })}
            options={[{ value: '', label: 'Select service' }, ...services.map((s) => ({ value: s.id, label: `${s.name} ($${Number(s.price).toFixed(2)})` }))]}
          />
          {errors.serviceId && <span className="text-xs text-red-600">{errors.serviceId}</span>}
          <Input label="Quantity" type="number" min={1} value={form.qty} onChange={(e) => setForm({ ...form, qty: e.target.value })} error={errors.qty} />
          <Input label="Date" type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} error={errors.date} />
        </form>
      </Modal>
    </div>
  )
}


