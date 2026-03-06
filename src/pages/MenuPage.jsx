import { useMemo, useState } from 'react'
import FoodCard from '../components/FoodCard'
import CategoryFilter from '../components/CategoryFilter'

function MenuPage({ foods, onAddToCart }) {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Pizza', 'Burgers', 'Drinks', 'Desserts', 'Meals']

  const filteredFoods = useMemo(() => {
    return foods.filter((food) => {
      const categoryMatch = activeCategory === 'All' || food.category === activeCategory
      const searchMatch = food.name.toLowerCase().includes(search.toLowerCase())
      return categoryMatch && searchMatch
    })
  }, [foods, search, activeCategory])

  return (
    <section className="container py-5">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-3">
        <h2 className="fw-bold mb-0">Our Menu</h2>
        <div className="input-group menu-search">
          <span className="input-group-text bg-white"><i className="bi bi-search" /></span>
          <input type="text" className="form-control" placeholder="Search food items" value={search} onChange={(event) => setSearch(event.target.value)} />
        </div>
      </div>

      <CategoryFilter categories={categories} activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

      <div className="row g-4">
        {filteredFoods.length ? filteredFoods.map((food) => <FoodCard key={food.id} food={food} onAddToCart={onAddToCart} />) : (
          <div className="col-12"><div className="alert alert-light border">No food items match your search.</div></div>
        )}
      </div>
    </section>
  )
}

export default MenuPage
