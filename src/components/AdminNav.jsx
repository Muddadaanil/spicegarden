import { NavLink } from 'react-router-dom'

function AdminNav() {
  const linkClass = ({ isActive }) => `btn btn-sm ${isActive ? 'btn-danger' : 'btn-outline-danger'}`

  return (
    <div className="d-flex flex-wrap gap-2 mb-4">
      <NavLink to="/admin/dashboard" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/admin/foods" className={linkClass}>Manage Foods</NavLink>
      <NavLink to="/admin/users" className={linkClass}>Manage Users</NavLink>
      <NavLink to="/admin/orders" className={linkClass}>Manage Orders</NavLink>
    </div>
  )
}

export default AdminNav
