function CategoryFilter({ categories, activeCategory, onCategoryChange }) {
  return (
    <div className="d-flex flex-wrap gap-2 mb-4">
      {categories.map((category) => (
        <button key={category} className={`btn btn-sm ${activeCategory === category ? 'btn-danger' : 'btn-outline-danger'}`} onClick={() => onCategoryChange(category)}>
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilter
