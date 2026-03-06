import { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { formatINR } from '../utils/currency'

function ManageOrdersPage({ orders }) {
  const [selectedOrder, setSelectedOrder] = useState(null)

  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-3">Manage Orders</h2>
      <AdminNav />
      <div className="bg-white rounded-4 shadow-sm p-3 table-responsive mb-4">
        <table className="table align-middle mb-0">
          <thead><tr><th>Order ID</th><th>Customer</th><th>Status</th><th>Total</th><th>Date</th><th>Action</th></tr></thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id}>
                <td>#{order.id}</td><td>{order.customerName}</td><td><span className="badge text-bg-warning">{order.status}</span></td><td>{formatINR(order.total)}</td><td>{order.createdAt}</td>
                <td><button className="btn btn-sm btn-outline-danger" onClick={() => setSelectedOrder(order)}>View Details</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <div className="bg-white rounded-4 shadow-sm p-4">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h5 className="fw-bold mb-0">Order #{selectedOrder.id} Details</h5>
            <button className="btn-close" onClick={() => setSelectedOrder(null)} aria-label="Close" />
          </div>
          <p className="mb-1"><strong>Customer:</strong> {selectedOrder.customerName}</p>
          <p className="mb-1"><strong>Phone:</strong> {selectedOrder.phone}</p>
          <p className="mb-3"><strong>Address:</strong> {selectedOrder.address}</p>
          <ul className="list-group mb-3">
            {selectedOrder.items.map((item, index) => (
              <li key={`${item.name}-${index}`} className="list-group-item d-flex justify-content-between"><span>{item.name} x {item.quantity}</span><span>{formatINR(item.quantity * item.price)}</span></li>
            ))}
          </ul>
          <p className="fw-bold mb-0">Total: {formatINR(selectedOrder.total)}</p>
        </div>
      )}
    </section>
  )
}

export default ManageOrdersPage
