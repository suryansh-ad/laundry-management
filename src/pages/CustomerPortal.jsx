import React, { useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import {
  getOrdersByCustomerId,
  listServices,
  addOrder,
  calculateOrderAmount,
  getServiceById
} from '../db.js'
import Table from '../components/Table.jsx'
import Button from '../components/Button.jsx'
import Modal from '../components/Modal.jsx'
import Select from '../components/Select.jsx'
import Input from '../components/Input.jsx'
import StatusBadge from '../components/StatusBadge.jsx'
import { jsPDF } from 'jspdf'

const emptyForm = {
  serviceId: '',
  qty: 1,
  date: new Date().toISOString().slice(0, 10)
}

export default function CustomerPortal() {
  const { user } = useAuth()
  const [orders, setOrders] = useState([])
  const [services, setServices] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  function refresh() {
    if (!user?.customerId) return
    setOrders(getOrdersByCustomerId(user.customerId))
    setServices(listServices())
  }

  useEffect(() => {
    refresh()
  }, [])

  function validate(values) {
    const errs = {}
    if (!values.serviceId) errs.serviceId = 'Service is required'
    if (!values.qty || Number(values.qty) <= 0) errs.qty = 'Quantity must be > 0'
    if (!values.date) errs.date = 'Date is required'
    return errs
  }

  function openNew() {
    setForm({ ...emptyForm, serviceId: services[0]?.id || '' })
    setErrors({})
    setModalOpen(true)
  }

  function onSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    addOrder({ ...form, customerId: user.customerId, qty: Number(form.qty), status: 'Pending' })
    setModalOpen(false)
    refresh()
  }

  function invoice(order) {
    const service = getServiceById(order.serviceId)
    const amount = calculateOrderAmount(order)
    const doc = new jsPDF()
    doc.setFontSize(18)
    doc.text('Customer Invoice', 20, 20)
    doc.setFontSize(12)
    doc.text(`Order ID: ${order.id}`, 20, 30)
    doc.text(`Date: ${order.date}`, 20, 38)
    doc.text(`Service: ${service?.name || order.serviceId}`, 20, 46)
    doc.text(`Quantity: ${order.qty}`, 20, 54)
    doc.text(`Status: ${order.status}`, 20, 62)
    doc.text(`Unit Price: $${Number(service?.price || 0).toFixed(2)}`, 20, 70)
    doc.text(`Total: $${amount.toFixed(2)}`, 20, 78)
    doc.save(`${order.id}.pdf`)
  }

  const columns = useMemo(() => [
    { key: 'id', title: 'Order ID', dataIndex: 'id' },
    { key: 'service', title: 'Service', dataIndex: 'serviceId', render: (v) => getServiceById(v)?.name || v },
    { key: 'qty', title: 'Qty', dataIndex: 'qty' },
    { key: 'date', title: 'Date', dataIndex: 'date' },
    { key: 'amount', title: 'Amount', dataIndex: 'id', render: (_, row) => `$${calculateOrderAmount(row).toFixed(2)}` },
    { key: 'status', title: 'Status', dataIndex: 'status', render: (v) => <StatusBadge status={v} /> },
    {
      key: 'actions',
      title: 'Actions',
      dataIndex: 'id',
      render: (_, row) => (
        <div className="flex gap-2">
          <Button onClick={() => invoice(row)}>Invoice</Button>
        </div>
      )
    }
  ], [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">My Orders</h1>
        <Button onClick={openNew}>New Order</Button>
      </div>
      <Table columns={columns} data={orders} rowKey="id" />

      <Modal
        open={modalOpen}
        title="New Order"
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





