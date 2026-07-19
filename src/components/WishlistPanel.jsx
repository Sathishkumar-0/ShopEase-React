import "./WishlistPanel.css";

const WishlistPanel = ({ wishlistItems, setWishlistItems, setCartItems, isOpen, onClose }) => {
  const handleRemove = (id) => {
    setWishlistItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleAddToCart = (item) => {
    setCartItems((prevItems) => {
      const existing = prevItems.find((cartItem) => cartItem.id === item.id);
      if (existing) {
        return prevItems.map((cartItem) =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
    // Remove from wishlist after adding to cart
    handleRemove(item.id);
  };

  const handleAddAllToCart = () => {
    setCartItems((prevItems) => {
      let updated = [...prevItems];
      wishlistItems.forEach((wishItem) => {
        const existing = updated.find((cartItem) => cartItem.id === wishItem.id);
        if (existing) {
          updated = updated.map((cartItem) =>
            cartItem.id === wishItem.id
              ? { ...cartItem, quantity: cartItem.quantity + 1 }
              : cartItem
          );
        } else {
          updated.push({ ...wishItem, quantity: 1 });
        }
      });
      return updated;
    });
    setWishlistItems([]);
  };

  return (
    <>
      <div
        className={`wishlist-overlay ${isOpen ? "wishlist-overlay--visible" : ""}`}
        onClick={onClose}
      />
      <aside className={`wishlist-panel ${isOpen ? "wishlist-panel--open" : ""}`}>
        <div className="wishlist-panel__header">
          <h3 className="wishlist-panel__title">
            Your Wishlist
            {wishlistItems.length > 0 && (
              <span className="wishlist-panel__count">{wishlistItems.length}</span>
            )}
          </h3>
          <button
            className="wishlist-panel__close"
            onClick={onClose}
            aria-label="Close wishlist"
          >
            ✕
          </button>
        </div>

        {wishlistItems.length === 0 ? (
          <div className="wishlist-panel__empty">
            <span className="wishlist-panel__empty-icon">❤️</span>
            <p>Your wishlist is empty</p>
            <p className="wishlist-panel__empty-sub">
              Tap the heart icon on products to save them!
            </p>
          </div>
        ) : (
          <>
            <ul className="wishlist-panel__items">
              {wishlistItems.map((item) => (
                <li key={item.id} className="wishlist-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="wishlist-item__image"
                  />
                  <div className="wishlist-item__details">
                    <p className="wishlist-item__brand">{item.brand}</p>
                    <p className="wishlist-item__name">{item.name}</p>
                    <p className="wishlist-item__price">
                      ₹{item.price.toLocaleString()}
                    </p>
                    <div className="wishlist-item__controls">
                      <button
                        className="wishlist-item__add-btn"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                      <button
                        className="wishlist-item__remove"
                        onClick={() => handleRemove(item.id)}
                        aria-label="Remove item"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="wishlist-panel__footer">
              <button className="wishlist-panel__add-all-btn" onClick={handleAddAllToCart}>
                Add All to Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default WishlistPanel;
