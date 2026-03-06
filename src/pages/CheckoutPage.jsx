import { useState } from 'react'
import { Link } from 'react-router-dom'
import { formatINR } from '../utils/currency'

function CheckoutPage({ foods, cart, cartTotal, onPlaceOrder }) {
  const [form, setForm] = useState({ name: '', phone: '', address: '' })
  const [orderPlaced, setOrderPlaced] = useState(null)

  const orderItems = cart
    .map((item) => {
      const food = foods.find((f) => f.id === item.id)
      return food ? { ...food, quantity: item.quantity } : null
    })
    .filter(Boolean)

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!orderItems.length) return
    const createdOrder = onPlaceOrder(form)
    setOrderPlaced(createdOrder)
  }

  if (orderPlaced) {
    return (
      <section className="container py-5">
        <div className="bg-white rounded-4 shadow-sm p-5 text-center">
          <i className="bi bi-check-circle-fill text-success fs-1" />
          <h2 className="fw-bold mt-3">Order Confirmed!</h2>
          <p className="text-secondary mb-1">Order #{orderPlaced.id} has been placed successfully.</p>
          <p className="text-secondary">Thank you for ordering from SpiceGarden.</p>
          <Link to="/menu" className="btn btn-danger mt-2">Order More</Link>
        </div>
      </section>
    )
  }

  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-4">Checkout</h2>
      {!orderItems.length ? (
        <div className="alert alert-light border">No items in cart. <Link to="/menu">Go to menu</Link></div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-7">
            <form className="bg-white rounded-4 shadow-sm p-4" onSubmit={handleSubmit}>
              <h5 className="fw-bold mb-3">Customer Details</h5>
              <div className="mb-3"><label className="form-label">Name</label><input className="form-control" name="name" required value={form.name} onChange={handleChange} /></div>
              <div className="mb-3"><label className="form-label">Phone</label><input className="form-control" name="phone" required value={form.phone} onChange={handleChange} /></div>
              <div className="mb-3"><label className="form-label">Address</label><textarea className="form-control" name="address" rows="3" required value={form.address} onChange={handleChange} /></div>
              <button className="btn btn-danger" type="submit">Place Order</button>
            </form>
          </div>
          <div className="col-lg-5">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h5 className="fw-bold mb-3">Order Summary</h5>
              {orderItems.map((item) => (
                <div key={item.id} className="d-flex justify-content-between small mb-2"><span>{item.name} x {item.quantity}</span><span>{formatINR(item.price * item.quantity)}</span></div>
              ))}
              <hr />
              <div className="d-flex justify-content-between fw-bold"><span>Total</span><span>{formatINR(cartTotal)}</span></div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CheckoutPage
