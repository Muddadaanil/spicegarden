import { Link } from 'react-router-dom'
import { formatINR } from '../utils/currency'

function FoodCard({ food, onAddToCart }) {
  return (
    <div className="col-sm-6 col-lg-4">
      <div className="card h-100 food-card border-0 shadow-sm">
        <img src={food.image} className="card-img-top food-image" alt={food.name} />
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <h5 className="card-title mb-0">{food.name}</h5>
            <span className="badge bg-danger-subtle text-danger-emphasis">{formatINR(food.price)}</span>
          </div>
          <p className="small text-secondary mb-2"><i className="bi bi-star-fill text-warning me-1" />{food.rating}</p>
          <p className="card-text text-secondary flex-grow-1">{food.description}</p>
          <div className="d-flex gap-2">
            <Link to={`/food/${food.id}`} className="btn btn-outline-danger btn-sm flex-fill">View</Link>
            <button className="btn btn-danger btn-sm flex-fill" onClick={() => onAddToCart(food.id)}>Add to Cart</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FoodCard
