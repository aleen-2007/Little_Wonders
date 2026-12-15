
import { useState } from "react";

const products = [
  {
    badge: "Best Seller",
    maker: "Sofia Ramos • Oaxaca, MX",
    rating: "4.9 (48)",
    name: "Wabi-Sabi Terracotta Amphora Vase",
    price: "$78.00",
    note: "Wood-fired clay",
    image: "https://lefoufou-creation.fr/images/posts/vente-artisanat.webp",
    category: "Ceramics"
  },
  {
    badge: "Limited Edition",
    maker: "Atelier Blanc • Normandy, FR",
    rating: "5.0 (26)",
    name: "Washed French Linen Throw Blanket",
    price: "$110.00",
    note: "100% Organic flax",
    image: "https://artspoke.art/crafts-textiles.png",
    category: "Textiles"
  },
  {
    badge: "Hand Poured",
    maker: "Terra & Ember • Portland, OR",
    rating: "4.8 (39)",
    name: "Wild Fig & Smoked Oak Botanical Candle",
    price: "$36.00",
    note: "65 hr burn time",
    image: "https://i.etsystatic.com/65005776/r/il/98ea2d/8027044163/il_fullxfull.8027044163_ii7t.jpg",
    category: "Living"
  },
  {
    badge: "One of a Kind",
    maker: "Soren Studio • Kyoto, JP",
    rating: "5.0 (14)",
    name: "Walnut Charcuterie Serving Platter",
    price: "$64.00",
    note: "Beeswax sealed",
    image:"https://maisonsana.com/cdn/shop/articles/IMG_3686.jpg?v=1734008773",
    category: "Living"
  }
];

function FeaturedProducts() {
  const [filter, setFilter] = useState("All Pieces");
  const [favorites, setFavorites] = useState([]);

  const filters = ["All Pieces", "Ceramics", "Textiles", "Living"];

  const visibleProducts =
    filter === "All Pieces"
      ? products
      : products.filter((product) => product.category === filter);

  function toggleFavorite(name) {
    if (favorites.includes(name)) {
      setFavorites(favorites.filter((item) => item !== name));
    } else {
      setFavorites([...favorites, name]);
    }
  }

  return (
    <section className="section products-section" id="shop">

      <div className="section-heading product-heading">
        <div>
          <p className="eyebrow">The Artisan Edit</p>
          <h2>Curated Artisan Favorites</h2>
          <p>
            Individually handcrafted objects with origin certificates and maker stamps.
          </p>
        </div>

        <div className="filter-tabs">
          {filters.map((item) => (
            <button
              key={item}
              className={filter === item ? "selected" : ""}
              onClick={() => setFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="product-grid">
        {visibleProducts.map((product) => (
          <article className="product-card" key={product.name}>

            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <span className="product-badge">{product.badge}</span>

              <button
                className="favorite-button"
                onClick={() => toggleFavorite(product.name)}
              >
                {favorites.includes(product.name) ? "♥" : "♡"}
              </button>
            </div>

            <div className="product-info">
              <div className="maker-line">
                <span>{product.maker}</span>
                <span>☆ {product.rating}</span>
              </div>

              <h3>{product.name}</h3>

              <div className="price-line">
                <strong>{product.price}</strong>
                <span>{product.note}</span>
              </div>
            </div>

          </article>
        ))}
      </div>

    </section>
  );
}

export default FeaturedProducts;