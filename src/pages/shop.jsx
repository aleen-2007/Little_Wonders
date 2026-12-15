
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import useProducts from "../hooks/useProducts.js";
import "../shop.css";

function Shop() {
  // Get products from Custom Hook
  const { products, loading, error } = useProducts();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(150);
  const [material, setMaterial] = useState("All");
  const [artisan, setArtisan] = useState("All");
  const [selectedValues, setSelectedValues] = useState([]);
  const [availability, setAvailability] = useState("All");
  const [sort, setSort] = useState("Featured");
  const [favorites, setFavorites] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [message, setMessage] = useState("");

  const filteredProducts = products
    .filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.maker.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      const matchesPrice = product.price <= maxPrice;

      const matchesMaterial =
        material === "All" || product.material === material;

      const matchesArtisan =
        artisan === "All" || product.maker === artisan;

      const matchesValues = selectedValues.every((value) =>
        product.values.includes(value)
      );

      const matchesAvailability =
        availability === "All" ||
        product.availability === availability;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesPrice &&
        matchesMaterial &&
        matchesArtisan &&
        matchesValues &&
        matchesAvailability
      );
    })
    .sort((a, b) => {
      if (sort === "Price: Low to High") {
        return a.price - b.price;
      }

      if (sort === "Price: High to Low") {
        return b.price - a.price;
      }

      if (sort === "Top Rated") {
        return b.rating - a.rating;
      }

      return 0;
    });

  function toggleFavorite(id) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  }

  function toggleValue(value) {
    setSelectedValues((previous) =>
      previous.includes(value)
        ? previous.filter((item) => item !== value)
        : [...previous, value]
    );
  }

  function resetFilters() {
    setSearch("");
    setCategory("All");
    setMaxPrice(150);
    setMaterial("All");
    setArtisan("All");
    setSelectedValues([]);
    setAvailability("All");
    setSort("Featured");
    setVisibleCount(6);
  }

  function getProductDetailsLink(product) {
    return (
      `/product-details?id=${encodeURIComponent(product.id)}` +
      `&image=${encodeURIComponent(product.image)}` +
      `&name=${encodeURIComponent(product.name)}` +
      `&category=${encodeURIComponent(product.category)}` +
      `&material=${encodeURIComponent(product.material || "Handmade")}` +
      `&price=${encodeURIComponent(product.price)}`
    );
  }

  return (
    <div className="shop-page">
      <Header />

      <div className="shop-breadcrumb">
        Home / Shop / All Handmade Goods
      </div>

      <section className="shop-intro">
        <p className="shop-subtitle">THE CRAFTIQUE COLLECTION</p>

        <h1>All Handmade Goods</h1>

        <p>
          Thoughtfully made pieces, created by skilled hands
          and inspired by the beauty of everyday living.
        </p>

        <div className="shop-categories">
          {[
            "All",
            "Crochet",
            "Ceramics",
            "Textiles",
            "Candles",
            "Woodwork",
            "Home Decor",
          ].map((item) => (
            <button
              key={item}
              className={category === item ? "active" : ""}
              onClick={() => {
                setCategory(item);
                setVisibleCount(6);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </section>

      <section className="shop-toolbar">
        <div className="shop-search">
          <input
            type="text"
            placeholder="Search handmade pieces..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setVisibleCount(6);
            }}
          />
        </div>

        <div className="shop-sort">
          <label>Sort by: </label>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option>Featured</option>
            <option>Price: Low to High</option>
            <option>Price: High to Low</option>
            <option>Top Rated</option>
          </select>
        </div>
      </section>

      <section className="shop-layout">
        <aside className="shop-filters">
          <div className="filter-heading">
            <h3>Filters</h3>
            <button onClick={resetFilters}>Clear All</button>
          </div>

          <div className="filter-group">
            <h4>Category</h4>

            {[
              "All",
              "Crochet",
              "Ceramics",
              "Textiles",
              "Candles",
              "Woodwork",
              "Home Decor",
            ].map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="category"
                  checked={category === item}
                  onChange={() => {
                    setCategory(item);
                    setVisibleCount(6);
                  }}
                />
                {item}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Price Range</h4>

            <p>Up to ${maxPrice}</p>

            <input
              type="range"
              min="20"
              max="150"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
            />
          </div>

          <div className="filter-group">
            <h4>Materials</h4>

            {[
              "All",
              "Cotton Yarn",
              "Clay",
              "Terracotta",
              "Natural Wool",
              "Stoneware Clay",
              "Organic Linen",
              "Soy Wax",
              "Solid Walnut",
              "Raw Brass",
            ].map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="material"
                  checked={material === item}
                  onChange={() => setMaterial(item)}
                />
                {item}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Artisan Guild</h4>

            {["All", "Craftique Artisan"].map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="artisan"
                  checked={artisan === item}
                  onChange={() => setArtisan(item)}
                />
                {item}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Values & Impact</h4>

            {[
              "Zero Plastic Packaging",
              "Fair Trade Certified",
              "100% Recycled Kraft Box",
            ].map((item) => (
              <label key={item}>
                <input
                  type="checkbox"
                  checked={selectedValues.includes(item)}
                  onChange={() => toggleValue(item)}
                />
                {item}
              </label>
            ))}
          </div>

          <div className="filter-group">
            <h4>Availability</h4>

            {["All", "In Stock Only", "Made-to-Order"].map((item) => (
              <label key={item}>
                <input
                  type="radio"
                  name="availability"
                  checked={availability === item}
                  onChange={() => setAvailability(item)}
                />
                {item}
              </label>
            ))}
          </div>

          <div className="filter-note">
            <span>✦</span>

            <h4>SLOW ATELIER NOTE</h4>

            <p>
              Every creation ships wrapped in botanical seeded paper
              that blooms into wildflowers when planted in moist soil.
            </p>

            <p>Compostable & Circular</p>
          </div>
        </aside>

        <div className="shop-products">
          <div className="shop-results">
            <p>
              {loading
                ? "Loading products..."
                : `${filteredProducts.length} handmade pieces`}
            </p>
          </div>

          {message && (
            <p className="shop-message">{message}</p>
          )}

          {loading ? (
            <div className="shop-no-results">
              <h3>Loading Products...</h3>
              <p>Please wait while we load handmade products.</p>
            </div>
          ) : error ? (
            <div className="shop-no-results">
              <h3>Unable to load products</h3>
              <p>{error}</p>

              <button onClick={() => window.location.reload()}>
                Try Again
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="shop-no-results">
              <h3>No products found</h3>
              <p>Try changing your filters.</p>

              <button onClick={resetFilters}>
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              <div className="shop-products-grid">
                {filteredProducts
                  .slice(0, visibleCount)
                  .map((product) => (
                    <div
                      className="shop-product-card"
                      key={product.id}
                    >
                      <div className="shop-product-image">
                        <Link to={getProductDetailsLink(product)}>
                          <img
                            src={product.image}
                            alt={product.name}
                            className="product-square-image"
                          />
                        </Link>

                        <button
                          className="shop-favorite"
                          type="button"
                          onClick={() => toggleFavorite(product.id)}
                          aria-label="Add to favorites"
                        >
                          {favorites.includes(product.id) ? "♥" : "♡"}
                        </button>
                      </div>

                      <div className="shop-product-info">
                        <p className="shop-product-category">
                          {product.category}
                        </p>

                        <h3>{product.name}</h3>

                        <p className="shop-product-maker">
                          By {product.maker}
                        </p>

                        <p className="shop-product-rating">
                          ★ {product.rating} ({product.reviews} reviews)
                        </p>

                        <div className="shop-product-bottom">
                          <span>${product.price}</span>

                          <button
                            type="button"
                            onClick={() =>
                              setMessage(
                                product.name + " added to your bag!"
                              )
                            }
                          >
                            Quick Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="shop-load-more">
                  <button
                    onClick={() =>
                      setVisibleCount((previous) => previous + 3)
                    }
                  >
                    Load More Handcrafted Items
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <section className="shop-philosophy">
        <p>MADE WITH INTENTION</p>

        <h2>The Beauty of Slow Making</h2>

        <p>
          We believe in meaningful objects, thoughtful materials,
          and the hands that bring every creation to life.
        </p>
      </section>

      <Footer />
    </div>
  );
}

export default Shop;