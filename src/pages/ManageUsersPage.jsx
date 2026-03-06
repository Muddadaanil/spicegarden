import AdminNav from '../components/AdminNav'

function ManageUsersPage({ users }) {
  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-3">Manage Users</h2>
      <AdminNav />
      <div className="bg-white rounded-4 shadow-sm p-3 table-responsive">
        <table className="table align-middle mb-0">
          <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Role</th><th>Joined</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>#{user.id}</td><td>{user.name}</td><td>{user.email}</td><td>{user.phone}</td><td>{user.role}</td><td>{user.joinedAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ManageUsersPage
