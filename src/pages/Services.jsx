import React, { useEffect, useMemo, useState } from 'react'
import { addService, deleteService, listServices, updateService } from '../db.js'
import Button from '../components/Button.jsx'
import Input from '../components/Input.jsx'
import Modal from '../components/Modal.jsx'
import Table from '../components/Table.jsx'

const emptyForm = { name: '', price: '' }

export default function Services() {
  const [services, setServices] = useState([])
  const [modalOpen, setModalOpen] = useState(false)
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [editingId, setEditingId] = useState(null)

  function refresh() {
    setServices(listServices())
  }

  useEffect(() => {
    refresh()
  }, [])

  function validate(values) {
    const errs = {}
    if (!values.name.trim()) errs.name = 'Name is required'
    if (values.price === '' || isNaN(Number(values.price))) errs.price = 'Price must be a number'
    if (Number(values.price) < 0) errs.price = 'Price must be >= 0'
    return errs
  }

  function openAdd() {
    setEditingId(null)
    setForm(emptyForm)
    setErrors({})
    setModalOpen(true)
  }

  function openEdit(service) {
    setEditingId(service.id)
    setForm({ name: service.name, price: service.price })
    setErrors({})
    setModalOpen(true)
  }

  function onSubmit(e) {
    e.preventDefault()
    const errs = validate(form)
    setErrors(errs)
    if (Object.keys(errs).length) return
    if (editingId) {
      updateService(editingId, form)
    } else {
      addService(form)
    }
    setModalOpen(false)
    refresh()
  }

  function onDelete(id) {
    if (!confirm('Delete this service?')) return
    deleteService(id)
    refresh()
  }

  const columns = useMemo(() => [
    { key: 'name', title: 'Name', dataIndex: 'name' },
    { key: 'price', title: 'Price', dataIndex: 'price', render: (v) => `$${Number(v).toFixed(2)}` },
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
        <h1 className="text-2xl font-semibold">Services & Pricing</h1>
        <Button onClick={openAdd}>Add Service</Button>
      </div>
      <Table columns={columns} data={services} rowKey="id" />

      <Modal
        open={modalOpen}
        title={editingId ? 'Edit Service' : 'Add Service'}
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
          <Input label="Price" type="number" step="0.01" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} error={errors.price} />
        </form>
      </Modal>
    </div>
  )
}


