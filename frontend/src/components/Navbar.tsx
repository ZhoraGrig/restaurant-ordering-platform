import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

export default function Navbar() {
  const { isAuthenticated, isAdmin, logout, user } = useAuth();
  const { itemCount } = useCart();

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200 bg-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-orange-600">
          Restaurant
        </Link>

        <div className="flex items-center gap-6 text-sm font-medium text-gray-700">
          <Link to="/" className="hover:text-orange-600">Menu</Link>
          <Link to="/contact" className="hover:text-orange-600">Contact</Link>

          <Link to="/cart" className="relative hover:text-orange-600">
            Cart
            {itemCount > 0 && (
              <span className="absolute -right-4 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-xs text-white">
                {itemCount}
              </span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              {isAdmin && (
                <Link to="/admin" className="hover:text-orange-600">Admin</Link>
              )}
              <Link to="/profile" className="hover:text-orange-600">
                {user?.email}
              </Link>
              <button
                onClick={logout}
                className="rounded bg-gray-100 px-3 py-1 hover:bg-gray-200"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="hover:text-orange-600">Login</Link>
              <Link
                to="/register"
                className="rounded bg-orange-500 px-3 py-1 text-white hover:bg-orange-600"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
