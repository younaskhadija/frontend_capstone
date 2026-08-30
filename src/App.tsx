import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/auth/ProtectedRoute'
import { StoreHeader } from './components/layout/StoreHeader'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'
import { AuthView } from './pages/auth/AuthView'
import { ProductCatalogPage } from './pages/catalog/ProductCatalogPage'

function Page({ title }: { title: string }) {
  return <main><h1>{title}</h1></main>
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <StoreHeader />
          <Routes>
            <Route element={<ProductCatalogPage />} path="/" />
            <Route element={<AuthView />} path="/login" />
            <Route element={<ProtectedRoute />}>
              <Route element={<Page title="Wishlist" />} path="/wishlist" />
              <Route element={<Page title="Checkout" />} path="/checkout" />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
