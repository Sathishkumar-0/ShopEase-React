import { useState } from "react";
import "./Navbar.css";
import CartPanel from "./CartPanel";
import WishlistPanel from "./WishlistPanel";

const Navbar = ({
  cartItems,
  setCartItems,
  wishlistItems,
  setWishlistItems,
  theme,
  toggleTheme,
}) => {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);

  return (
    <>
      <nav className="navbar">
        <div className="navbar__brand">
          <h2>ShopEase</h2>
        </div>

        <ul className="navbar__links">
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
        </ul>

        <div className="navbar__actions">
          <button
            className="nav-btn nav-btn--icon cart-btn"
            aria-label="Cart"
            onClick={() => setIsCartOpen(true)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <circle cx="9" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
              <path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.7a1 1 0 0 0 1-.8L18.3 8H7" />
            </svg>
            {cartItems.reduce((total, item) => total + item.quantity, 0) > 0 && (
              <span className="cart-badge">
                {cartItems.reduce((total, item) => total + item.quantity, 0)}
              </span>
            )}
          </button>
          <button
            className="nav-btn nav-btn--icon wishlist-btn"
            aria-label="Wishlist"
            onClick={() => setIsWishlistOpen(true)}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M12 20s-6.5-4.2-8.5-8.1C1.3 8 2.4 4.4 5.8 3.6 8.1 3 10 4.3 12 6.3c2-2 3.9-3.3 6.2-2.7 3.4.8 4.5 4.4 2.3 8.3C18.5 15.8 12 20 12 20Z" />
            </svg>
            {wishlistItems.length > 0 && (
              <span className="wishlist-badge">
                {wishlistItems.length}
              </span>
            )}
          </button>
          <button
            className="nav-btn nav-btn--icon theme-toggle-btn"
            aria-label="Toggle theme"
            onClick={toggleTheme}
            style={{ fontSize: "1.1rem", cursor: "pointer" }}
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <span className="navbar__user">Hello User</span>
        </div>
      </nav>

      <CartPanel
        cartItems={cartItems}
        setCartItems={setCartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
      />

      <WishlistPanel
        wishlistItems={wishlistItems}
        setWishlistItems={setWishlistItems}
        setCartItems={setCartItems}
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
      />
    </>
  );
};

export default Navbar;
