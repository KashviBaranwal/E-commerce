import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { items } = useCart();
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const cartCount = items.reduce((n, i) => n + i.qty, 0);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query ? `/?keyword=${encodeURIComponent(query)}` : "/");
  };

  return (
    <header className="border-b border-line bg-canvas sticky top-0 z-20">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center gap-6">
        <Link to="/" className="font-display text-2xl text-pine shrink-0">
          Provisions
        </Link>

        <form onSubmit={handleSearch} className="flex-1 max-w-md hidden sm:block">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the shelves&hellip;"
            className="w-full border border-line rounded-full px-4 py-2 text-sm bg-white/60 focus-visible:outline-none focus:border-pine"
          />
        </form>

        <nav className="flex items-center gap-5 ml-auto text-sm font-medium">
          <Link to="/cart" className="relative text-ink hover:text-pine">
            Cart
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-clay text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          {user ? (
            <>
              <Link to="/orders" className="hover:text-pine">Orders</Link>
              {user.role === "admin" && (
                <Link to="/admin" className="hover:text-pine">Admin</Link>
              )}
              <button onClick={logout} className="hover:text-pine">
                Sign out
              </button>
              <span className="text-moss hidden md:inline">Hi, {user.name.split(" ")[0]}</span>
            </>
          ) : (
            <Link to="/login" className="hover:text-pine">Sign in</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
