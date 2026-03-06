import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function RegisterPage({ onRegister, onCustomerLogin }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (form.password !== form.confirmPassword) {
      setMessage('Password and confirm password must match.')
      setMessageType('danger')
      return
    }

    const result = onRegister({
      name: form.name,
      email: form.email,
      phone: form.phone,
      password: form.password,
    })

    if (!result.success) {
      setMessage(result.message)
      setMessageType('danger')
      return
    }

    onCustomerLogin({ email: form.email, password: form.password })
    setMessage('Registration successful. Redirecting to menu...')
    setMessageType('info')
    setTimeout(() => navigate('/menu'), 600)
    setForm({ name: '', email: '', phone: '', password: '', confirmPassword: '' })
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-7 col-lg-6">
          <div className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="fw-bold mb-4">Create Account</h2>
            <form onSubmit={handleSubmit}>
              <div className="row g-3">
                <div className="col-md-6"><label className="form-label">Name</label><input name="name" value={form.name} onChange={handleChange} className="form-control" required /></div>
                <div className="col-md-6"><label className="form-label">Phone</label><input name="phone" value={form.phone} onChange={handleChange} className="form-control" required /></div>
                <div className="col-12"><label className="form-label">Email</label><input type="email" name="email" value={form.email} onChange={handleChange} className="form-control" required /></div>
                <div className="col-md-6"><label className="form-label">Password</label><input type="password" name="password" value={form.password} onChange={handleChange} className="form-control" required /></div>
                <div className="col-md-6"><label className="form-label">Confirm Password</label><input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} className="form-control" required /></div>
              </div>
              {message && <div className={`alert alert-${messageType} mt-3 mb-0`}>{message}</div>}
              <button className="btn btn-danger w-100 mt-3" type="submit">Register</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default RegisterPage
