import { Route, Routes } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import MainNavbar from './components/MainNavbar'
import SiteFooter from './components/SiteFooter'
import RoleProtectedRoute from './components/RoleProtectedRoute'
import HomePage from './pages/HomePage'
import MenuPage from './pages/MenuPage'
import FoodDetailsPage from './pages/FoodDetailsPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ContactPage from './pages/ContactPage'
import AdminLoginPage from './pages/AdminLoginPage'
import AdminDashboardPage from './pages/AdminDashboardPage'
import ManageFoodPage from './pages/ManageFoodPage'
import ManageUsersPage from './pages/ManageUsersPage'
import ManageOrdersPage from './pages/ManageOrdersPage'
import { foodItems as initialFoods } from './data/foodData'
import { usersData as initialUsers } from './data/usersData'
import { ordersData as initialOrders } from './data/ordersData'
import './styles/restaurant.css'

const ADMIN_CREDENTIALS = {
  email: 'admin@spicegarden.com',
  password: 'admin123',
}

function App() {
  const [foods, setFoods] = useState(initialFoods)
  const [users, setUsers] = useState(initialUsers)
  const [orders, setOrders] = useState(initialOrders)
  const [cart, setCart] = useState([])
  const [authUser, setAuthUser] = useState(() => {
    const storedUser = localStorage.getItem('spicegarden_auth_user')
    return storedUser ? JSON.parse(storedUser) : null
  })

  const cartCount = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])
  const cartTotal = useMemo(
    () =>
      cart.reduce((total, item) => {
        const food = foods.find((f) => f.id === item.id)
        return total + (food ? food.price * item.quantity : 0)
      }, 0),
    [cart, foods],
  )
  const isAdminAuthenticated = authUser?.role === 'Admin'
  const isCustomerAuthenticated = authUser?.role === 'Customer'

  useEffect(() => {
    if (authUser) {
      localStorage.setItem('spicegarden_auth_user', JSON.stringify(authUser))
    } else {
      localStorage.removeItem('spicegarden_auth_user')
    }
  }, [authUser])

  const addToCart = (foodId) => {
    setCart((current) => {
      const item = current.find((entry) => entry.id === foodId)
      if (item) {
        return current.map((entry) =>
          entry.id === foodId ? { ...entry, quantity: entry.quantity + 1 } : entry,
        )
      }
      return [...current, { id: foodId, quantity: 1 }]
    })
  }

  const updateCartQty = (foodId, quantity) => {
    if (quantity <= 0) {
      setCart((current) => current.filter((item) => item.id !== foodId))
      return
    }
    setCart((current) =>
      current.map((item) => (item.id === foodId ? { ...item, quantity } : item)),
    )
  }

  const removeFromCart = (foodId) => {
    setCart((current) => current.filter((item) => item.id !== foodId))
  }

  const clearCart = () => setCart([])

  const addFood = (food) => {
    const newFood = { ...food, id: foods.length ? Math.max(...foods.map((f) => f.id)) + 1 : 1 }
    setFoods((current) => [...current, newFood])
  }

  const editFood = (id, updatedFood) => {
    setFoods((current) =>
      current.map((food) => (food.id === id ? { ...food, ...updatedFood, id } : food)),
    )
  }

  const deleteFood = (id) => {
    setFoods((current) => current.filter((food) => food.id !== id))
    setCart((current) => current.filter((item) => item.id !== id))
  }

  const registerUser = (newUser) => {
    const emailExists = users.some(
      (user) => user.email.toLowerCase() === newUser.email.toLowerCase(),
    )
    if (emailExists) {
      return { success: false, message: 'Email already registered.' }
    }

    const createdUser = {
      id: users.length ? Math.max(...users.map((user) => user.id)) + 1 : 1,
      role: 'Customer',
      joinedAt: '2026-03-06',
      ...newUser,
    }

    setUsers((current) => [
      ...current,
      createdUser,
    ])
    return { success: true, user: createdUser }
  }

  const placeOrder = (customerDetails) => {
    const createdOrder = {
      id: orders.length ? Math.max(...orders.map((order) => order.id)) + 1 : 101,
      customerName: customerDetails.name,
      phone: customerDetails.phone,
      address: customerDetails.address,
      status: 'Placed',
      total: Number(cartTotal.toFixed(2)),
      createdAt: '2026-03-06',
      items: cart.map((cartItem) => {
        const food = foods.find((foodEntry) => foodEntry.id === cartItem.id)
        return {
          name: food?.name ?? 'Unknown Item',
          quantity: cartItem.quantity,
          price: food?.price ?? 0,
        }
      }),
    }

    setOrders((current) => [createdOrder, ...current])
    clearCart()
    return createdOrder
  }

  const handleCustomerLogin = ({ email, password }) => {
    const user = users.find(
      (entry) =>
        entry.email.toLowerCase() === email.toLowerCase() &&
        entry.password === password &&
        entry.role === 'Customer',
    )
    if (!user) {
      return false
    }

    setAuthUser({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    })
    return true
  }

  const handleAdminLogin = ({ email, password }) => {
    if (
      email.toLowerCase() !== ADMIN_CREDENTIALS.email ||
      password !== ADMIN_CREDENTIALS.password
    ) {
      return false
    }

    setAuthUser({
      id: 0,
      name: 'Admin',
      email: ADMIN_CREDENTIALS.email,
      role: 'Admin',
    })
    return true
  }

  const handleLogout = () => {
    setAuthUser(null)
  }

  return (
    <div className="app-shell">
      <MainNavbar
        cartCount={cartCount}
        authUser={authUser}
        onLogout={handleLogout}
      />
      <main className="pb-5">
        <Routes>
          <Route path="/" element={<HomePage foods={foods} />} />
          <Route path="/menu" element={<MenuPage foods={foods} onAddToCart={addToCart} />} />
          <Route
            path="/food/:id"
            element={<FoodDetailsPage foods={foods} onAddToCart={addToCart} />}
          />
          <Route
            path="/cart"
            element={
              <CartPage
                foods={foods}
                cart={cart}
                cartTotal={cartTotal}
                onQuantityChange={updateCartQty}
                onRemove={removeFromCart}
              />
            }
          />
          <Route
            path="/checkout"
            element={
              <RoleProtectedRoute
                isAuthenticated={isCustomerAuthenticated}
                redirectPath="/login"
              >
                <CheckoutPage
                  foods={foods}
                  cart={cart}
                  cartTotal={cartTotal}
                  onPlaceOrder={placeOrder}
                />
              </RoleProtectedRoute>
            }
          />
          <Route
            path="/login"
            element={
              <LoginPage
                onCustomerLogin={handleCustomerLogin}
                isCustomerAuthenticated={isCustomerAuthenticated}
              />
            }
          />
          <Route
            path="/register"
            element={<RegisterPage onRegister={registerUser} onCustomerLogin={handleCustomerLogin} />}
          />
          <Route path="/contact" element={<ContactPage />} />
          <Route
            path="/admin/login"
            element={
              <AdminLoginPage
                onAdminLogin={handleAdminLogin}
                isAdminAuthenticated={isAdminAuthenticated}
                defaultCredentials={ADMIN_CREDENTIALS}
              />
            }
          />

          <Route
            element={
              <RoleProtectedRoute
                isAuthenticated={isAdminAuthenticated}
                redirectPath="/admin/login"
                asOutlet
              />
            }
          >
            <Route
              path="/admin/dashboard"
              element={
                <AdminDashboardPage
                  foodsCount={foods.length}
                  usersCount={users.length}
                  ordersCount={orders.length}
                />
              }
            />
            <Route
              path="/admin/foods"
              element={
                <ManageFoodPage
                  foods={foods}
                  onAddFood={addFood}
                  onEditFood={editFood}
                  onDeleteFood={deleteFood}
                />
              }
            />
            <Route path="/admin/users" element={<ManageUsersPage users={users} />} />
            <Route path="/admin/orders" element={<ManageOrdersPage orders={orders} />} />
          </Route>
        </Routes>
      </main>
      <SiteFooter />
    </div>
  )
}

export default App
