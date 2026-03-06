import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'

function LoginPage({ onCustomerLogin, isCustomerAuthenticated }) {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [message, setMessage] = useState('')

  if (isCustomerAuthenticated) {
    return <Navigate to="/menu" replace />
  }

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const isLoggedIn = onCustomerLogin(form)
    if (!isLoggedIn) {
      setMessage('Invalid customer credentials.')
      return
    }
    setMessage('')
    navigate('/menu')
  }

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-5">
          <div className="bg-white rounded-4 shadow-sm p-4">
            <h2 className="fw-bold mb-4">Customer Login</h2>
            <p className="small text-secondary mb-1">Use: user@example.com / user123</p>
            <p className="small text-secondary mb-3">
              New user? <Link to="/register">Create an account</Link>
            </p>
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Email</label>
                <input
                  type="email"
                  name="email"
                  className="form-control"
                  placeholder="Enter email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input
                  type="password"
                  name="password"
                  className="form-control"
                  placeholder="Enter password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>
              {message && <div className="alert alert-danger py-2">{message}</div>}
              <button type="submit" className="btn btn-danger w-100">Login</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default LoginPage
