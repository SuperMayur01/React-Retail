import { useEffect } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from './contexts/AuthContext'
import { useCart } from './contexts/CartContext'
import Header from './components/Header'

function App() {
  const { state: authState } = useAuth()
  const { totalItems } = useCart()
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    if (!authState.isLoggedIn && location.pathname.startsWith('/checkout')) {
      navigate('/login', { state: { from: location }, replace: true })
    }
  }, [authState.isLoggedIn, location, navigate])

  return (
    <div className="min-h-screen bg-gray-50">
      <Header totalItems={totalItems} />
      <main className="container mx-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}

export default App
