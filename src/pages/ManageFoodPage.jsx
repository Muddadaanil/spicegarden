import { useState } from 'react'
import AdminNav from '../components/AdminNav'
import { formatINR } from '../utils/currency'

const emptyForm = {
  name: '',
  category: 'Pizza',
  price: '',
  rating: '',
  image: '',
  description: '',
  longDescription: '',
}

function ManageFoodPage({ foods, onAddFood, onEditFood, onDeleteFood }) {
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  const resetForm = () => {
    setForm(emptyForm)
    setEditingId(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const payload = {
      ...form,
      price: Number(form.price),
      rating: Number(form.rating),
      image: form.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80',
    }

    if (editingId) onEditFood(editingId, payload)
    else onAddFood(payload)

    resetForm()
  }

  const startEdit = (food) => {
    setEditingId(food.id)
    setForm({
      name: food.name,
      category: food.category,
      price: food.price,
      rating: food.rating,
      image: food.image,
      description: food.description,
      longDescription: food.longDescription,
    })
  }

  return (
    <section className="container py-5">
      <h2 className="fw-bold mb-3">Manage Food Items</h2>
      <AdminNav />
      <div className="row g-4">
        <div className="col-lg-5">
          <form className="bg-white rounded-4 shadow-sm p-4" onSubmit={handleSubmit}>
            <h5 className="fw-bold mb-3">{editingId ? 'Edit Food Item' : 'Add Food Item'}</h5>
            <div className="row g-3">
              <div className="col-12"><input className="form-control" placeholder="Food name" name="name" value={form.name} onChange={handleChange} required /></div>
              <div className="col-md-6"><select className="form-select" name="category" value={form.category} onChange={handleChange}><option>Pizza</option><option>Burgers</option><option>Drinks</option><option>Desserts</option><option>Meals</option></select></div>
              <div className="col-md-3"><input className="form-control" type="number" step="0.01" placeholder="Price" name="price" value={form.price} onChange={handleChange} required /></div>
              <div className="col-md-3"><input className="form-control" type="number" step="0.1" placeholder="Rating" name="rating" value={form.rating} onChange={handleChange} required /></div>
              <div className="col-12"><input className="form-control" placeholder="Image URL" name="image" value={form.image} onChange={handleChange} /></div>
              <div className="col-12"><textarea className="form-control" rows="2" placeholder="Short description" name="description" value={form.description} onChange={handleChange} required /></div>
              <div className="col-12"><textarea className="form-control" rows="3" placeholder="Long description" name="longDescription" value={form.longDescription} onChange={handleChange} required /></div>
            </div>
            <div className="d-flex gap-2 mt-3">
              <button className="btn btn-danger" type="submit">{editingId ? 'Update Item' : 'Add Item'}</button>
              {editingId && <button className="btn btn-outline-secondary" type="button" onClick={resetForm}>Cancel</button>}
            </div>
          </form>
        </div>

        <div className="col-lg-7">
          <div className="bg-white rounded-4 shadow-sm p-3 table-responsive">
            <table className="table align-middle mb-0">
              <thead><tr><th>Name</th><th>Category</th><th>Price</th><th>Rating</th><th>Action</th></tr></thead>
              <tbody>
                {foods.map((food) => (
                  <tr key={food.id}>
                    <td>{food.name}</td>
                    <td>{food.category}</td>
                    <td>{formatINR(food.price)}</td>
                    <td>{food.rating}</td>
                    <td>
                      <div className="d-flex gap-2">
                        <button className="btn btn-sm btn-outline-primary" onClick={() => startEdit(food)}>Edit</button>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => onDeleteFood(food.id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ManageFoodPage
