import { createContext, useContext, useReducer, useEffect, ReactNode } from 'react'

interface AuthState {
  isLoggedIn: boolean
  user: { name: string } | null
}

type AuthAction =
  | { type: 'LOGIN'; payload: { name: string } }
  | { type: 'LOGOUT' }

const AuthContext = createContext<{
  state: AuthState
  dispatch: React.Dispatch<AuthAction>
  login: (name: string) => void
  logout: () => void
} | null>(null)

function authReducer(state: AuthState, action: AuthAction): AuthState {
  switch (action.type) {
    case 'LOGIN':
      localStorage.setItem('auth', JSON.stringify(action.payload))
      return { isLoggedIn: true, user: action.payload }
    case 'LOGOUT':
      localStorage.removeItem('auth')
      return { isLoggedIn: false, user: null }
    default:
      return state
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(authReducer, { isLoggedIn: false, user: null })

  // Load from localStorage on init
  useEffect(() => {
    const saved = localStorage.getItem('auth')
    if (saved && !state.isLoggedIn) {
      dispatch({ type: 'LOGIN', payload: JSON.parse(saved) })
    }
  }, [])

  const login = (name: string) => dispatch({ type: 'LOGIN', payload: { name } })
  const logout = () => dispatch({ type: 'LOGOUT' })

  return (
    <AuthContext.Provider value={{ state, dispatch, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
