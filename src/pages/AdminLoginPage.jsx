import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function AdminLoginPage({ onAdminLogin, isAdminAuthenticated, defaultCredentials }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')

  if (isAdminAuthenticated) {
    return <Navigate to="/admin/dashboard" replace />
  }

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const isLoggedIn = onAdminLogin(form)
    if (!isLoggedIn) {
      setMessage('Invalid admin credentials.')
      return
    }
    setMessage('')
    navigate('/admin/dashboard')
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="fw-bold mb-4">Admin Login</h2>
            <p className="small text-secondary mb-3">Admin login</p>
            <div className="alert alert-warning small py-2">
              <div><strong>Default Email:</strong> {defaultCredentials.email}</div>
              <div><strong>Default Password:</strong> {defaultCredentials.password}</div>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  className="form-control"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="admin@spicegarden.com"
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-control"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="********"
                  required
                />
              </div>
              {message && <div className="alert alert-danger py-2">{message}</div>}
              <button type="submit" className="btn btn-danger w-100">Login as Admin</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default AdminLoginPage
