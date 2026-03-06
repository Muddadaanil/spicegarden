import { Link, NavLink } from 'react-router-dom'

function MainNavbar({ cartCount, authUser, onLogout }) {
  const isAdminAuthenticated = authUser?.role === 'Admin'
  const isCustomerAuthenticated = authUser?.role === 'Customer'

  const navItemClass = ({ isActive }) =>
    `nav-link fw-semibold ${isActive ? 'text-warning' : 'text-white'}`

  return (
    <nav className="navbar navbar-expand-lg sticky-top app-navbar shadow-sm">
      <div className="container">
        <Link className="navbar-brand text-white fw-bold fs-3" to="/">
          <i className="bi bi-fire me-2 text-warning" />SpiceGarden
        </Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto gap-lg-2">
            <li className="nav-item"><NavLink to="/" className={navItemClass} end>Home</NavLink></li>
            <li className="nav-item"><NavLink to="/menu" className={navItemClass}>Menu</NavLink></li>
            <li className="nav-item"><NavLink to="/contact" className={navItemClass}>Contact</NavLink></li>
            {!authUser && (
              <>
                <li className="nav-item"><NavLink to="/login" className={navItemClass}>Login</NavLink></li>
                <li className="nav-item"><NavLink to="/register" className={navItemClass}>Register</NavLink></li>
              </>
            )}
            {!isCustomerAuthenticated && (
              <li className="nav-item">
                <NavLink
                  to={isAdminAuthenticated ? '/admin/dashboard' : '/admin/login'}
                  className={navItemClass}
                >
                  Admin
                </NavLink>
              </li>
            )}
            <li className="nav-item">
              <NavLink to="/cart" className={navItemClass}>
                <i className="bi bi-cart3 me-1" />Cart
                <span className="badge bg-warning text-dark ms-2">{cartCount}</span>
              </NavLink>
            </li>
            {authUser && (
              <li className="nav-item">
                <button
                  type="button"
                  className="btn btn-sm btn-outline-light ms-lg-2 mt-1 mt-lg-0"
                  onClick={onLogout}
                >
                  Logout
                </button>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default MainNavbar
