import { Link } from 'react-router-dom'
import { formatINR } from '../utils/currency'

function HomePage({ foods }) {
  const popular = foods.slice(0, 4)

  return (
    <>
      <section className="hero-section py-5">
        <div className="container py-md-4">
          <div className="row align-items-center g-4">
            <div className="col-lg-6 text-white">
              <h1 className="display-5 fw-bold">Fresh Taste, Fast Delivery</h1>
              <p className="lead">Order hot pizzas, juicy burgers, healthy meals, and sweet desserts from SpiceGarden.</p>
              <Link to="/menu" className="btn btn-warning btn-lg fw-semibold">Explore Menu</Link>
            </div>
            <div className="col-lg-6">
              <img className="img-fluid rounded-4 shadow" src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80" alt="Restaurant" />
            </div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold mb-0">Popular Dishes</h2>
          <Link to="/menu" className="text-danger fw-semibold">View all</Link>
        </div>
        <div className="row g-4">
          {popular.map((food) => (
            <div key={food.id} className="col-sm-6 col-lg-3">
              <Link to={`/food/${food.id}`} className="text-reset">
                <div className="card border-0 shadow-sm h-100 food-card">
                  <img src={food.image} className="card-img-top home-food-image" alt={food.name} />
                  <div className="card-body">
                    <h5 className="card-title">{food.name}</h5>
                    <p className="mb-0 text-danger fw-semibold">{formatINR(food.price)}</p>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="offer-section py-5">
        <div className="container">
          <h2 className="fw-bold text-center text-white mb-4">Special Offers</h2>
          <div className="row g-3 text-center">
            <div className="col-md-4"><div className="offer-card p-4 rounded-4"><i className="bi bi-tag fs-2" /><h5 className="mt-2">20% Off Meals</h5><p className="mb-0">Use code MEAL20 at checkout.</p></div></div>
            <div className="col-md-4"><div className="offer-card p-4 rounded-4"><i className="bi bi-truck fs-2" /><h5 className="mt-2">Free Delivery</h5><p className="mb-0">On all orders above ₹500.</p></div></div>
            <div className="col-md-4"><div className="offer-card p-4 rounded-4"><i className="bi bi-gift fs-2" /><h5 className="mt-2">Dessert Combo</h5><p className="mb-0">Buy 2 desserts, get 1 free.</p></div></div>
          </div>
        </div>
      </section>

      <section className="container py-5">
        <div className="row g-4">
          <div className="col-lg-7">
            <h2 className="fw-bold">About SpiceGarden</h2>
            <p className="text-secondary mb-0">We serve handcrafted dishes prepared by expert chefs with fresh ingredients and balanced spices. Our focus is quality food, quick service, and a delightful customer experience.</p>
          </div>
          <div className="col-lg-5">
            <div className="p-4 bg-white rounded-4 shadow-sm h-100">
              <h5 className="fw-bold">Contact Information</h5>
              <p className="mb-1"><i className="bi bi-geo-alt me-2 text-danger" />221B Food Street, New York</p>
              <p className="mb-1"><i className="bi bi-telephone me-2 text-danger" />+1 987 654 3210</p>
              <p className="mb-0"><i className="bi bi-envelope me-2 text-danger" />hello@spicegarden.com</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
