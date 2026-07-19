import "./Control.css";

const Control = ({
  brands,
  searchQuery,
  setSearchQuery,
  selectedBrand,
  setSelectedBrand,
  selectedSort,
  setSelectedSort,
}) => {
  return (
    <section className="control-panel">
      <div className="control-panel__group">
        <label className="control-panel__label" htmlFor="search-products">
          Search
        </label>
        <input
          id="search-products"
          className="control-panel__input"
          type="text"
          placeholder="Search products..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="control-panel__group">
        <label className="control-panel__label" htmlFor="filter-brand">
          Filter
        </label>
        <select
          id="filter-brand"
          className="control-panel__select"
          value={selectedBrand}
          onChange={(e) => setSelectedBrand(e.target.value)}
        >
          <option value="All">All Brands</option>
          {brands.map((brand) => {
            return <option key={brand} value={brand}>{brand}</option>;
          })}
        </select>
      </div>

      <div className="control-panel__group">
        <label className="control-panel__label" htmlFor="sort-products">
          Sort
        </label>
        <select
          id="sort-products"
          className="control-panel__select"
          value={selectedSort}
          onChange={(e) => setSelectedSort(e.target.value)}
        >
          <option value="">Recommended</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="name-asc">Name: A to Z</option>
          <option value="name-desc">Name: Z to A</option>
        </select>
      </div>
    </section>
  );
};

export default Control;
