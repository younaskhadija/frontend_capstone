import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export function ProtectedRoute() {
  const { user, loading } = useAuth()

  if (loading) {
    return <p role="status">Checking your account…</p>
  }

  return user ? <Outlet /> : <Navigate replace to="/login" />
}
