import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useCart } from '../../context/CartContext'
import { logoutCustomer } from '../../services/firebaseService'
import './StoreHeader.css'

export function StoreHeader() {
  const { user } = useAuth()
  const { itemCount } = useCart()
  const navigate = useNavigate()

  async function handleLogout() {
    await logoutCustomer()
    navigate('/')
  }

  return (
    <header className="store-header">
      <div className="store-header__content">
        <NavLink aria-label="DJ World home" className="store-header__brand" to="/">
          DJ World
        </NavLink>

        <nav aria-label="Main navigation" className="store-header__nav">
          <NavLink className={({ isActive }) => `store-header__link${isActive ? ' store-header__link--active' : ''}`} to="/">
            Home
          </NavLink>
          <NavLink
            className={({ isActive }) => `store-header__link${isActive && user ? ' store-header__link--active' : ''}`}
            to={user ? '/wishlist' : '/login'}
          >
            Wishlist
          </NavLink>
          <NavLink className="store-header__link store-header__cart" to="/checkout">
            Cart <span aria-label={`${itemCount} items`} className="store-header__cart-count">{itemCount}</span>
          </NavLink>
          {user ? (
            <button className="store-header__logout" onClick={() => void handleLogout()} type="button">
              Logout
            </button>
          ) : (
            <NavLink className={({ isActive }) => `store-header__link${isActive ? ' store-header__link--active' : ''}`} to="/login">
              Login / Register
            </NavLink>
          )}
        </nav>
      </div>
    </header>
  )
}
