import { ReactNode } from 'react'
import { useAuth } from '../contexts/AuthContext'
import { useLocation, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

interface ProtectedRouteProps {
  children: ReactNode
}

export function ProtectedRoute({ children }: ProtectedRouteProps) {
  const { state } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (!state.isLoggedIn) {
      navigate('/login', { state: { from: location } })
    }
  }, [state.isLoggedIn, navigate, location])

  if (!state.isLoggedIn) {
    return null
  }

  return <>{children}</>
}
