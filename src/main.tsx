import React from 'react'
import ReactDOM from 'react-dom/client'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import { AppProviders } from './providers/AppProviders'
import { ProtectedRoute } from './components/ProtectedRoute'
import './index.css'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
})

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, lazy: () => import('./pages/Catalog').then(m => ({ Component: m.default })) },
      { path: 'product/:id', lazy: () => import('./pages/ProductDetail').then(m => ({ Component: m.default })) },
      { path: 'cart', lazy: () => import('./pages/Cart').then(m => ({ Component: m.default })) },
      { path: 'login', lazy: () => import('./pages/Login').then(m => ({ Component: m.default })) },
      { path: 'checkout', lazy: () => import('./components/ProtectedCheckout').then(m => ({ Component: m.ProtectedCheckout })) },
      { path: 'order-confirmation/:orderId', lazy: () => import('./components/ProtectedOrderConfirmation').then(m => ({ Component: m.ProtectedOrderConfirmation })) },
    ],
  },
])

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </QueryClientProvider>
  </React.StrictMode>,
)
