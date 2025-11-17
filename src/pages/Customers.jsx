import React, { useEffect, useMemo, useState } from 'react'
import { addCustomer, deleteCustomer, listCustomers, updateCustomer, getOrdersByCustomerId } from '../db.js'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import Modal from '../components/Modal.jsx'
import Table from '../components/Table.jsx'

const emptyForm = { name: '', phone: '', email: '', address: '' }

export default function Customers() {
  const [customers, setCustomers] = useState([])
  const [search, setSearch] = useState('')
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [history, setHistory] = useState([])

  function refresh() {
    setCustomers(listCustomers(search))
  }

  useEffect(() => {
    refresh()
  }, [search])

  function validate(values) {
    const errs = {}
    if (!values.name.trim()) errs.name = 'Name is required'
    if (!values.phone.trim()) errs.phone = 'Phone is required'
    if (!values.email.trim()) errs.email = 'Email is required'
    if (values.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errs.email = 'Invalid email'
    return errs
  }

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setErrors({})
    setModalOpen(true)
    setHistory([])
  }

  function openEdit(customer) {
    setEditingId(customer.id)
    setForm({ name: customer.name, phone: customer.phone, email: customer.email, address: customer.address })
    setErrors({})
    setModalOpen(true)
    setHistory(getOrdersByCustomerId(customer.id))
  }

  function onSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (editingId) {
      updateCustomer(editingId, form)
    } else {
      addCustomer(form)
    }
    setModalOpen(false)
    refresh()
  }

  function onDelete(id) {
    if (!confirm('Delete this customer? Their orders will also be deleted.')) return
    deleteCustomer(id)
    refresh()
  }

  const columns = useMemo(() => [
    { key: 'name', title: 'Name', dataIndex: 'name' },
    { key: 'phone', title: 'Phone', dataIndex: 'phone' },
    { key: 'email', title: 'Email', dataIndex: 'email' },
    { key: 'address', title: 'Address', dataIndex: 'address' },
    {
      key: 'actions',
      title: 'Actions',
      dataIndex: 'id',
      render: (_, row) => (
        <div className="flex gap-2">
          <Button variant="secondary" onClick={() => openEdit(row)}>Edit</Button>
          <Button variant="danger" onClick={() => onDelete(row.id)}>Delete</Button>
        </div>
      )
    }
  ], [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Customers</h1>
        <Button onClick={openAdd}>Add Customer</Button>
      </div>
      <div className="max-w-md">
        <Input placeholder="Search by name, phone or email..." value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>
      <Table columns={columns} data={customers} rowKey="id" />

      <Modal
        open={modalOpen}
        title={editingId ? 'Edit Customer' : 'Add Customer'}
        onClose={() => setModalOpen(false)}
        actions={
          <>
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button onClick={onSubmit}>{editingId ? 'Save' : 'Create'}</Button>
          </>
        }
      >
        <form onSubmit={onSubmit} className="space-y-3">
          <Input label="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} error={errors.name} />
          <Input label="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} error={errors.phone} />
          <Input label="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} error={errors.email} />
          <Input label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
        </form>
        {editingId && (
          <div className="mt-6">
            <h3 className="font-medium mb-2">Order History</h3>
            <div className="text-sm space-y-1 max-h-40 overflow-auto">
              {history.length === 0 && <div className="text-gray-500">No orders yet.</div>}
              {history.map((h) => (
                <div key={h.id} className="flex items-center justify-between border rounded px-2 py-1">
                  <div className="truncate">{h.id}</div>
                  <div className="text-gray-500">{h.date}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}


