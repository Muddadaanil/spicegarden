import { Link, useParams } from 'react-router-dom'
import { formatINR } from '../utils/currency'

function FoodDetailsPage({ foods, onAddToCart }) {
  const { id } = useParams()
  const food = foods.find((item) => item.id === Number(id))

  if (!food) {
    return <section className="container py-5"><div className="alert alert-warning">Food item not found.</div></section>
  }

  return (
    <section className="container py-5">
      <div className="row g-4 align-items-center">
        <div className="col-md-6"><img src={food.image} alt={food.name} className="img-fluid rounded-4 shadow-sm" /></div>
        <div className="col-md-6">
          <p className="text-danger fw-semibold mb-2">{food.category}</p>
          <h2 className="fw-bold">{food.name}</h2>
          <p className="text-secondary">{food.longDescription}</p>
          <p className="h4 text-danger fw-bold mb-3">{formatINR(food.price)}</p>
          <p className="mb-4"><i className="bi bi-star-fill text-warning me-2" />{food.rating} Rating</p>
          <div className="d-flex gap-2">
            <button className="btn btn-danger" onClick={() => onAddToCart(food.id)}>Add to Cart</button>
            <Link to="/menu" className="btn btn-outline-danger">Back to Menu</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FoodDetailsPage
