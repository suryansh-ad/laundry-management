
const KEYS = {
  customers: 'db_customers',
  services: 'db_services',
  orders: 'db_orders',
  users: 'db_users'
}

function read(key) {
  const raw = localStorage.getItem(key)
  return raw ? JSON.parse(raw) : []
}

function write(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

function generateId(prefix) {
  return `${prefix}_${Math.random().toString(36).slice(2, 9)}`
}

function seedIfEmpty() {
  const customers = read(KEYS.customers)
  const services = read(KEYS.services)
  const orders = read(KEYS.orders)
  const users = read(KEYS.users)
  if (customers.length === 0) {
    write(KEYS.customers, [
      { id: 'cust_001', name: 'Alice Johnson', phone: '555-1234', email: 'alice@example.com', address: '12 Elm St' },
      { id: 'cust_002', name: 'Bob Smith', phone: '555-5678', email: 'bob@example.com', address: '98 Oak Ave' },
      { id: 'cust_003', name: 'Carol Davis', phone: '555-9012', email: 'carol@example.com', address: '33 Pine Rd' }
    ])
  }
  if (services.length === 0) {
    write(KEYS.services, [
      { id: 'svc_001', name: 'Wash', price: 5 },
      { id: 'svc_002', name: 'Iron', price: 3 },
      { id: 'svc_003', name: 'Dry-Clean', price: 12 },
      { id: 'svc_004', name: 'Premium Wash', price: 9 }
    ])
  }
  if (orders.length === 0) {
    const today = new Date().toISOString().slice(0, 10)
    write(KEYS.orders, [
      { id: 'ord_001', customerId: 'cust_001', serviceId: 'svc_001', qty: 4, date: today, status: 'Pending' },
      { id: 'ord_002', customerId: 'cust_002', serviceId: 'svc_003', qty: 2, date: today, status: 'In-Progress' }
    ])
  }
  if (users.length === 0) {
   
    write(KEYS.users, [
      { id: 'user_owner', role: 'owner', name: 'Owner', email: 'owner@laundry.test', password: 'owner123' },
      { id: 'user_staff', role: 'staff', name: 'Staff', email: 'staff@laundry.test', password: 'staff123' },
      { id: 'user_cust_alice', role: 'customer', name: 'Alice Johnson', email: 'alice@example.com', password: 'alice123', customerId: 'cust_001' }
    ])
  }
}


export function listCustomers(search = '') {
  seedIfEmpty()
  const customers = read(KEYS.customers)
  if (!search) return customers
  const s = search.toLowerCase()
  return customers.filter(
    (c) =>
      c.name.toLowerCase().includes(s) ||
      c.phone.toLowerCase().includes(s) ||
      c.email.toLowerCase().includes(s)
  )
}

export function addCustomer(customer) {
  const customers = read(KEYS.customers)
  const newCustomer = { ...customer, id: generateId('cust') }
  customers.push(newCustomer)
  write(KEYS.customers, customers)
  return newCustomer
}

export function updateCustomer(id, updates) {
  const customers = read(KEYS.customers)
  const idx = customers.findIndex((c) => c.id === id)
  if (idx >= 0) {
    customers[idx] = { ...customers[idx], ...updates }
    write(KEYS.customers, customers)
    return customers[idx]
  }
  return null
}

export function deleteCustomer(id) {
  const customers = read(KEYS.customers).filter((c) => c.id !== id)
  write(KEYS.customers, customers)
  // Also delete customer's orders
  const orders = read(KEYS.orders).filter((o) => o.customerId !== id)
  write(KEYS.orders, orders)
}

export function getCustomerById(id) {
  const customers = read(KEYS.customers)
  return customers.find((c) => c.id === id) || null
}

// Services
export function listServices() {
  seedIfEmpty()
  return read(KEYS.services)
}

export function addService(service) {
  const services = read(KEYS.services)
  const newService = { ...service, id: generateId('svc'), price: Number(service.price) }
  services.push(newService)
  write(KEYS.services, services)
  return newService
}

export function updateService(id, updates) {
  const services = read(KEYS.services)
  const idx = services.findIndex((s) => s.id === id)
  if (idx >= 0) {
    const updated = { ...services[idx], ...updates }
    updated.price = Number(updated.price)
    services[idx] = updated
    write(KEYS.services, services)
    return services[idx]
  }
  return null
}

export function deleteService(id) {
  const services = read(KEYS.services).filter((s) => s.id !== id)
  write(KEYS.services, services)
}

export function getServiceById(id) {
  const services = read(KEYS.services)
  return services.find((s) => s.id === id) || null
}

// Orders
export function listOrders(filterStatus = '') {
  seedIfEmpty()
  const orders = read(KEYS.orders)
  if (!filterStatus) return orders
  return orders.filter((o) => o.status === filterStatus)
}

export function addOrder(order) {
  const orders = read(KEYS.orders)
  const newOrder = { ...order, id: generateId('ord'), qty: Number(order.qty) }
  orders.push(newOrder)
  write(KEYS.orders, orders)
  return newOrder
}

const STATUS_FLOW = ['Pending', 'In-Progress', 'Completed', 'Delivered']

export function nextOrderStatus(current) {
  const idx = STATUS_FLOW.indexOf(current)
  if (idx === -1 || idx === STATUS_FLOW.length - 1) return current
  return STATUS_FLOW[idx + 1]
}

export function previousOrderStatus(current) {
  const idx = STATUS_FLOW.indexOf(current)
  if (idx <= 0) return current
  return STATUS_FLOW[idx - 1]
}

export function updateOrder(id, updates) {
  const orders = read(KEYS.orders)
  const idx = orders.findIndex((o) => o.id === id)
  if (idx >= 0) {
    orders[idx] = { ...orders[idx], ...updates }
    write(KEYS.orders, orders)
    return orders[idx]
  }
  return null
}

export function deleteOrder(id) {
  const orders = read(KEYS.orders).filter((o) => o.id !== id)
  write(KEYS.orders, orders)
}

export function getOrdersByCustomerId(customerId) {
  const orders = read(KEYS.orders)
  return orders.filter((o) => o.customerId === customerId)
}

// Analytics
export function calculateOrderAmount(order) {
  const service = getServiceById(order.serviceId)
  const price = service ? Number(service.price) : 0
  return Number(order.qty) * price
}

export function totalRevenue() {
  const orders = read(KEYS.orders)
  return orders.reduce((sum, o) => sum + calculateOrderAmount(o), 0)
}

export function dailyOrderCount(dateIso = new Date().toISOString().slice(0, 10)) {
  const orders = read(KEYS.orders)
  return orders.filter((o) => o.date === dateIso).length
}

export function statusCounts() {
  const orders = read(KEYS.orders)
  return orders.reduce(
    (acc, o) => {
      acc[o.status] = (acc[o.status] || 0) + 1
      return acc
    },
    { Pending: 0, 'In-Progress': 0, Completed: 0, Delivered: 0 }
  )
}

// Users/Auth
export function listUsers() {
  seedIfEmpty()
  return read(KEYS.users)
}

export function findUserByEmail(email) {
  const users = listUsers()
  return users.find((u) => u.email.toLowerCase() === String(email).toLowerCase()) || null
}

export function authenticate(email, password) {
  const users = listUsers()
  const user = users.find((u) => u.email.toLowerCase() === String(email).toLowerCase() && u.password === password)
  return user || null
}

export function registerUser({ role, name, email, password, phone = '', address = '' }) {
  const users = listUsers()
  if (users.some((u) => u.email.toLowerCase() === String(email).toLowerCase())) {
    throw new Error('Email already registered')
  }
  const newUser = { id: generateId('user'), role, name, email, password }
  // If registering a customer, create a linked customer record
  if (role === 'customer') {
    const existingCustomerByEmail = listCustomers().find((c) => c.email.toLowerCase() === String(email).toLowerCase())
    const customer = existingCustomerByEmail || addCustomer({ name, phone, email, address })
    newUser.customerId = customer.id
  }
  const updated = [...users, newUser]
  write(KEYS.users, updated)
  return newUser
}


