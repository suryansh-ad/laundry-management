import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext.jsx'
import Input from '../../components/Input.jsx'
import Select from '../../components/Select.jsx'
import Button from '../../components/Button.jsx'

const roles = [
  { value: 'customer', label: 'Customer' },
  { value: 'staff', label: 'Staff' }
  // Owner registration is typically restricted; use seeded owner
]

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [role, setRole] = useState('customer')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const payload = { role, name, email, password, phone, address }
      await register(payload)
      navigate('/home', { replace: true })
    } catch (err) {
      setError(err.message || 'Registration failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto w-full">
      <div className="mb-6 text-center">
        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-brand-600 text-white">🧺</div>
        <h1 className="mt-3 text-2xl font-semibold">Create account</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">Choose your role and sign up</p>
      </div>
      <div className="rounded-xl border border-gray-200 dark:border-gray-700 bg-white/70 dark:bg-gray-800/70 backdrop-blur p-5">
        {error && <div className="mb-3 text-sm text-red-600">{error}</div>}
        <form onSubmit={onSubmit} className="space-y-3">
          <Select label="Role" value={role} onChange={(e) => setRole(e.target.value)} options={roles} />
          <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} required />
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          {role === 'customer' && (
            <>
              <Input label="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <Input label="Address" value={address} onChange={(e) => setAddress(e.target.value)} />
            </>
          )}
          <Button className="w-full" disabled={loading}>{loading ? 'Creating account...' : 'Register'}</Button>
        </form>
        <div className="mt-3 text-sm">
          Already have an account? <Link to="/auth/login" className="text-brand-600 hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  )
}


