import { useState } from "react";
import "./ProductCard.css";

const ProductCard = ({ product, setCartItems, setWishlistItems, isWishlisted }) => {
  const [particles, setParticles] = useState([]);

  const handleAddToCart = () => {
    setCartItems((prevItems) => {
      const item = prevItems.find((item) => item.id === product.id);
      if (item) {
        return prevItems.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
      } else {
        return [...prevItems, { ...product, quantity: 1 }]
      }
    })
  };

  const createParticles = () => {
    const emojis = ["❤️", "💖", "✨", "💕", "🌸"];
    const count = 12;
    const newParticles = Array.from({ length: count }).map((_, i) => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 40 + Math.random() * 60;
      const x = Math.cos(angle) * distance;
      const y = Math.sin(angle) * distance;
      const size = 10 + Math.random() * 12;
      const delay = Math.random() * 0.08;
      const rot = `${Math.random() * 360}deg`;

      return {
        id: `${Date.now()}-${i}`,
        x,
        y,
        size,
        emoji: emojis[Math.floor(Math.random() * emojis.length)],
        delay,
        rot,
      };
    });

    setParticles(newParticles);

    // Clear particles after completion (800ms animation + max delay)
    setTimeout(() => {
      setParticles([]);
    }, 1000);
  };

  const handleToggleWishlist = () => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        return prev.filter((item) => item.id !== product.id);
      } else {
        createParticles();
        return [...prev, product];
      }
    });
  };

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
        />
        {product.discount && (
          <span className="product-card__badge">{product.discount}</span>
        )}
        <button
          className={`product-card__wishlist ${isWishlisted ? "product-card__wishlist--active" : ""}`}
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          {isWishlisted ? "♥" : "♡"}
          {particles.map((p) => (
            <span
              key={p.id}
              className="wishlist-particle"
              style={{
                "--particle-x": `${p.x}px`,
                "--particle-y": `${p.y}px`,
                "--particle-delay": `${p.delay}s`,
                "--particle-rot": p.rot,
                fontSize: `${p.size}px`,
              }}
            >
              {p.emoji}
            </span>
          ))}
        </button>
      </div>

      <div className="product-card__content">
        <div className="product-card__brand">{product.brand}</div>
        <h3 className="product-card__title">{product.name}</h3>

        <div className="product-card__rating">
          <span className="product-card__stars">
            ★ {product.rating.toFixed(1)}
          </span>
        </div>

        <div className="product-card__price-row">
          <p className="product-card__price">
            ₹{product.price.toLocaleString()}
          </p>
          {product.originalPrice && (
            <span className="product-card__original-price">
              ₹{product.originalPrice.toLocaleString()}
            </span>
          )}
        </div>

        <button className="product-card__add-btn" onClick={handleAddToCart}>Add to Cart</button>
      </div>
    </article>
  );
};

export default ProductCard;
