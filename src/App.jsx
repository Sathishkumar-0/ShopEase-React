import "./App.css";
import Navbar from "./components/Navbar";
import MainContent from "./components/MainContent";
import ProductCard from "./components/ProductCard";
import products from "../Products";
import Control from "./components/Control";
import Footer from "./components/Footer";
import { useEffect, useState } from "react";

const App = () => {

  //Local state for cart items
  const [cartItems, setCartItems] = useState(() => {
    return localStorage.getItem("cartItems") ? JSON.parse(localStorage.getItem("cartItems")) : []
  });

  //Local state for wishlist items
  const [wishlistItems, setWishlistItems] = useState(() => {
    return localStorage.getItem("wishlistItems") ? JSON.parse(localStorage.getItem("wishlistItems")) : []
  });

  //Local state for theme
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light";
  });

  //Search and Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [selectedSort, setSelectedSort] = useState("");

  //useEffect to persist the cart items in localStorage
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  //useEffect to persist the wishlist items in localStorage
  useEffect(() => {
    localStorage.setItem("wishlistItems", JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  //useEffect to apply theme
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const brands = [...new Set(products.map((product) => product.brand))];

  // Calculate filtered and sorted products dynamically
  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesBrand =
        selectedBrand === "All" || product.brand === selectedBrand;
      return matchesSearch && matchesBrand;
    })
    .sort((a, b) => {
      if (selectedSort === "price-asc") return a.price - b.price;
      if (selectedSort === "price-desc") return b.price - a.price;
      if (selectedSort === "name-asc") return a.name.localeCompare(b.name);
      if (selectedSort === "name-desc") return b.name.localeCompare(a.name); // Correct Z-A sorting
      return 0; // Default Recommended
    });

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedBrand("All");
    setSelectedSort("");
  };

  return (
    <div className="app-shell">
      <Navbar
        cartItems={cartItems}
        setCartItems={setCartItems}
        wishlistItems={wishlistItems}
        setWishlistItems={setWishlistItems}
        theme={theme}
        toggleTheme={toggleTheme}
      />
      <MainContent />
      <Control
        brands={brands}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        selectedSort={selectedSort}
        setSelectedSort={setSelectedSort}
      />
      <section className="product-list">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => {
            return (
              <ProductCard
                key={product.id}
                product={product}
                setCartItems={setCartItems}
                setWishlistItems={setWishlistItems}
                isWishlisted={wishlistItems.some((item) => item.id === product.id)}
              />
            );
          })
        ) : (
          <div className="no-results">
            <span className="no-results__icon">🔍</span>
            <h4 className="no-results__title">No Products Found</h4>
            <p className="no-results__text">
              We couldn't find anything matching your current filters. Try resetting them.
            </p>
            <button className="no-results__clear-btn" onClick={handleClearFilters}>
              Reset Filters
            </button>
          </div>
        )}
      </section>
      <Footer />
    </div>
  );
};

export default App;
