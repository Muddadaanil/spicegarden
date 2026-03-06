import AdminNav from '../components/AdminNav'

function AdminDashboardPage({ foodsCount, usersCount, ordersCount }) {
  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-3">Admin Dashboard</h2>
      <AdminNav />
      <div className="row g-4">
        <div className="col-md-4"><div className="dashboard-card bg-white rounded-4 shadow-sm p-4 h-100"><p className="text-secondary mb-1">Total Food Items</p><h3 className="fw-bold text-danger mb-0">{foodsCount}</h3></div></div>
        <div className="col-md-4"><div className="dashboard-card bg-white rounded-4 shadow-sm p-4 h-100"><p className="text-secondary mb-1">Total Users</p><h3 className="fw-bold text-danger mb-0">{usersCount}</h3></div></div>
        <div className="col-md-4"><div className="dashboard-card bg-white rounded-4 shadow-sm p-4 h-100"><p className="text-secondary mb-1">Total Orders</p><h3 className="fw-bold text-danger mb-0">{ordersCount}</h3></div></div>
      </div>
    </section>
  )
}

export default AdminDashboardPage
