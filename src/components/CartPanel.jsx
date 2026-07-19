import "./CartPanel.css";

const CartPanel = ({ cartItems, setCartItems, isOpen, onClose }) => {
  const totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleIncrement = (id) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const handleDecrement = (id) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.id === id);
      if (item.quantity === 1) {
        return prev.filter((i) => i.id !== id);
      }
      return prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  };

  const handleRemove = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <>
      <div
        className={`cart-overlay ${isOpen ? "cart-overlay--visible" : ""}`}
        onClick={onClose}
      />
      <aside className={`cart-panel ${isOpen ? "cart-panel--open" : ""}`}>
        <div className="cart-panel__header">
          <h3 className="cart-panel__title">
            Your Cart
            {totalQuantity > 0 && (
              <span className="cart-panel__count">{totalQuantity}</span>
            )}
          </h3>
          <button
            className="cart-panel__close"
            onClick={onClose}
            aria-label="Close cart"
          >
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-panel__empty">
            <span className="cart-panel__empty-icon">🛒</span>
            <p>Your cart is empty</p>
            <p className="cart-panel__empty-sub">
              Add some products to get started!
            </p>
          </div>
        ) : (
          <>
            <ul className="cart-panel__items">
              {cartItems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-item__image"
                  />
                  <div className="cart-item__details">
                    <p className="cart-item__brand">{item.brand}</p>
                    <p className="cart-item__name">{item.name}</p>
                    <p className="cart-item__price">
                      ₹{(item.price * item.quantity).toLocaleString()}
                    </p>
                    <div className="cart-item__controls">
                      <button
                        className="cart-item__qty-btn"
                        onClick={() => handleDecrement(item.id)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>
                      <span className="cart-item__qty">{item.quantity}</span>
                      <button
                        className="cart-item__qty-btn"
                        onClick={() => handleIncrement(item.id)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        className="cart-item__remove"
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

            <div className="cart-panel__footer">
              <div className="cart-panel__total">
                <span>Total</span>
                <span className="cart-panel__total-price">
                  ₹{totalPrice.toLocaleString()}
                </span>
              </div>
              <button className="cart-panel__checkout-btn">
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  );
};

export default CartPanel;
