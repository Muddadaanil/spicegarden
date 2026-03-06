import { Navigate, Outlet, useLocation } from 'react-router-dom'

function RoleProtectedRoute({
  isAuthenticated,
  redirectPath,
  asOutlet = false,
  children,
}) {
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to={redirectPath} replace state={{ from: location }} />
  }

  if (asOutlet) {
    return <Outlet />
  }

  return children
}

export default RoleProtectedRoute
