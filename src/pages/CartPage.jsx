import { Link } from 'react-router-dom'
import { formatINR } from '../utils/currency'

function CartPage({ foods, cart, cartTotal, onQuantityChange, onRemove }) {
  const cartItems = cart
    .map((item) => {
      const food = foods.find((f) => f.id === item.id)
      return food ? { ...food, quantity: item.quantity } : null
    })
    .filter(Boolean)

  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-4">Your Cart</h2>
      {!cartItems.length ? (
        <div className="alert alert-light border">Cart is empty. <Link to="/menu">Browse menu</Link></div>
      ) : (
        <div className="row g-4">
          <div className="col-lg-8">
            <div className="table-responsive bg-white rounded-4 shadow-sm p-3">
              <table className="table align-middle mb-0">
                <thead><tr><th>Item</th><th>Price</th><th>Quantity</th><th>Total</th><th>Action</th></tr></thead>
                <tbody>
                  {cartItems.map((item) => (
                    <tr key={item.id}>
                      <td>{item.name}</td>
                      <td>{formatINR(item.price)}</td>
                      <td>
                        <div className="d-inline-flex align-items-center gap-2">
                          <button className="btn btn-sm btn-outline-secondary" onClick={() => onQuantityChange(item.id, item.quantity - 1)}>-</button>
                          <span>{item.quantity}</span>
                          <button className="btn btn-sm btn-outline-secondary" onClick={() => onQuantityChange(item.id, item.quantity + 1)}>+</button>
                        </div>
                      </td>
                      <td>{formatINR(item.price * item.quantity)}</td>
                      <td><button className="btn btn-sm btn-outline-danger" onClick={() => onRemove(item.id)}>Remove</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <div className="col-lg-4">
            <div className="bg-white rounded-4 shadow-sm p-4">
              <h5 className="fw-bold">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2"><span>Items Total</span><span>{formatINR(cartTotal)}</span></div>
              <div className="d-flex justify-content-between mb-3"><span>Delivery</span><span>{formatINR(49)}</span></div>
              <hr />
              <div className="d-flex justify-content-between fw-bold fs-5 mb-3"><span>Grand Total</span><span>{formatINR(cartTotal + 49)}</span></div>
              <Link to="/checkout" className="btn btn-danger w-100">Proceed to Checkout</Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default CartPage
