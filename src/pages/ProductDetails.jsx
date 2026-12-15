
import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Footer from "../components/Footer.jsx";
import "../productdetails.css";

const productCatalog = {
  1: {
    name: "Wabi-Sabi Terracotta Vase",
    category: "Ceramics",
    material: "Terracotta",
    price: 78,
    artisan: "Sofia Ramos",
    location: "Oaxaca, Mexico",
    sku: "CRT-OAX-882",
    images: ["https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=1000"],
  },
  2: {
    name: "Washed French Linen Throw",
    category: "Textiles",
    material: "Organic Linen",
    price: 110,
    artisan: "Claire Martin",
    location: "Normandy, France",
    sku: "TXT-FR-102",
    images: ["https://suvasa.in/cdn/shop/files/Crochet_Table_Runner_1_Suvasa22Aug202500641.jpg?crop=center&height=1200&v=1774700334&width=1200"],
  },
  3: {
    name: "Wild Fig Botanical Candle",
    category: "Candles",
    material: "Soy Wax",
    price: 36,
    artisan: "Amelie Laurent",
    location: "Provence, France",
    sku: "CND-FR-203",
    images: ["https://static.wixstatic.com/media/4f6c52_041ce58f47764b86a959be44515801b6~mv2.png/v1/fill/w_980,h_980,al_c,q_90/4f6c52_041ce58f47764b86a959be44515801b6~mv2.png"],
  },
  4: {
    name: "Hand-Carved Walnut Board",
    category: "Woodwork",
    material: "Solid Walnut",
    price: 64,
    artisan: "Daniel Wood",
    location: "Kyoto, Japan",
    sku: "WD-JP-304",
    images: ["https://homekode.com/cdn/shop/files/Zerik_Round_Carved_Edge_Teak_Wood_Bowl_001.png?crop=center&height=1200&v=1776690658&width=1200"],
  },
  5: {
    name: "Speckled Ceramic Pour-over",
    category: "Ceramics",
    material: "Stoneware Clay",
    price: 52,
    artisan: "Soren Studio",
    location: "Kyoto, Japan",
    sku: "CRM-OAX-505",
    images: ["https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=700"],
  },
  7: {
    name: "Hand-Tufted Wool Rug",
    category: "Textiles",
    material: "Organic Wool",
    price: 68,
    artisan: "Lina Atelier",
    location: "Morocco",
    sku: "TXT-MA-707",
    images: ["https://www.bloomycocoon.com/assets/crochet_cushion_cover-BtWQq08C-BtWQq08C.png"],
  },
  8: {
    name: "Botanical Incense Burner",
    category: "Ceramics",
    material: "Stoneware Clay",
    price: 28,
    artisan: "Sofia Ramos",
    location: "Oaxaca, Mexico",
    sku: "CRM-OAX-808",
    images: ["https://i.etsystatic.com/19238805/r/il/bd0c34/6772629862/il_fullxfull.6772629862_iirn.jpg"],
  },
  9: {
    name: "Carved Teak Salad Servers",
    category: "Woodwork",
    material: "Reclaimed Teak",
    price: 38,
    artisan: "Daniel Wood",
    location: "Kyoto, Japan",
    sku: "WD-JP-909",
    images: ["https://i.etsystatic.com/17479067/r/il/2137ed/5338058364/il_fullxfull.5338058364_k9cn.jpg"],
  },
  10: {
    name: "Handmade Ceramic Bowl",
    category: "Ceramics",
    material: "Natural Stoneware",
    price: 45,
    artisan: "Atelier Blanc",
    location: "Normandy, France",
    sku: "CRM-FR-1010",
    images: ["https://i.etsystatic.com/9081785/r/il/9e795d/4352293639/il_fullxfull.4352293639_bo5i.jpg"],
  },
  11: {
    name: "Woven Natural Storage Basket",
    category: "Home Decor",
    material: "Natural Wicker",
    price: 55,
    artisan: "Maren Craft",
    location: "Oaxaca, Mexico",
    sku: "DEC-MA-1111",
    images: ["https://files.azoo.co/generate/2523/2500x1800%3Ajpg/polish_20240419_164623306/grosser-gehaekelter-aufbewahrungskorb-mit-henkel-7.webp"],
  },
};

const reviews = [
  {
    name: "Elena Vance",
    date: "Oct 14, 2024",
    title: "Beautiful handmade quality",
    text: "A beautiful piece with lovely natural details. It adds warmth and character to my home.",
    helpful: 18,
  },
  {
    name: "Marcus Chen",
    date: "Nov 02, 2024",
    title: "Exactly what I wanted",
    text: "The quality and finish are wonderful. The handmade details make this product special.",
    helpful: 24,
  },
  {
    name: "Clara Lindqvist",
    date: "Nov 18, 2024",
    title: "Lovely addition to my home",
    text: "The colors and materials are beautiful. I love the natural handmade look.",
    helpful: 12,
  },
];

function ProductDetails() {
  const params = new URLSearchParams(window.location.search);

  const productId = Number(params.get("id") || 1);
  const shopImage = params.get("image");

  const originalProduct =
    productCatalog[productId] || productCatalog[1];

  // بيانات المنتج القادمة من صفحة Shop
  const currentProduct = {
    ...originalProduct,
    name: params.get("name") || originalProduct.name,
    category: params.get("category") || originalProduct.category,
    material: params.get("material") || originalProduct.material,
    price:
      params.get("price") !== null
        ? Number(params.get("price"))
        : originalProduct.price,

    // نفس صورة المنتج في الصور الأربع
    images: [
      shopImage || originalProduct.images[0],
      shopImage || originalProduct.images[0],
      shopImage || originalProduct.images[0],
      shopImage || originalProduct.images[0],
    ],
  };

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState("Natural");
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState("story");

  function toggleAccordion(section) {
    setActiveAccordion(
      activeAccordion === section ? "" : section
    );
  }

  function addToCart() {
    setAddedToCart(true);
  }

  const relatedProducts = Object.entries(productCatalog)
    .filter(([id]) => Number(id) !== productId)
    .slice(0, 4);

  return (
    <div className="product-details-page">
      <div className="product-announcement">
        Free artisan gift packaging on orders over $80 •
        Handcrafted with sustainable materials
      </div>

      <Header />

      <main>
        <div className="product-breadcrumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/shop">Shop</Link>
          <span>/</span>
          <span>{currentProduct.category}</span>
          <span>/</span>
          <span>{currentProduct.name}</span>
        </div>

        <section className="product-top-section">
          <div className="product-gallery">
            <div className="product-main-image-wrap">
              <span className="handmade-label">
                ♡ HANDCRAFTED UNIQUE PIECE
              </span>

              <img
                className="product-main-image"
                src={currentProduct.images[selectedImage]}
                alt={currentProduct.name}
                style={{
                  objectFit: "cover",
                  objectPosition: "center center",
                  transform: "scale(1)",
                }}
              />

              <button
                className="image-zoom-button"
                type="button"
                onClick={() => setSelectedImage(0)}
              >
                ⌕
              </button>
            </div>

            <div className="product-thumbnails">
              {currentProduct.images.map((image, index) => (
                <button
                  className={`product-thumbnail ${
                    selectedImage === index ? "selected" : ""
                  }`}
                  type="button"
                  key={`${productId}-${index}`}
                  onClick={() => setSelectedImage(index)}
                >
                  <img
                    src={image}
                    alt={`${currentProduct.name} ${index + 1}`}
                    style={{
                      objectFit: "cover",
                      objectPosition: "center center",
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="product-information">
            <div className="product-maker-line">
              <span className="maker-avatar">
                {currentProduct.artisan
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </span>

              <span>
                Handcrafted by <strong>{currentProduct.artisan}</strong>
                {" "}• {currentProduct.location}
              </span>
            </div>

            <p className="product-edition">
              • EDITION 04/25
              <span>• SKU: {currentProduct.sku}</span>
            </p>

            <h1>{currentProduct.name}</h1>

            <div className="product-rating">
              <span className="rating-stars">★★★★★</span>
              <strong>4.9</strong>
              <span>•</span>
              <a href="#reviews">128 verified reviews</a>
            </div>

            <div className="product-price-box">
              <div className="product-price">
                ${currentProduct.price.toFixed(2)} <span>USD</span>
              </div>
              <p>A thoughtfully made piece for your home.</p>
              <p className="stock-line">
                ● In Stock • Handcrafted in small batches
              </p>
            </div>

            <div className="product-option-block">
              <div className="option-heading">
                <span>MATERIAL:</span>
                <span>{currentProduct.material}</span>
              </div>
            </div>

            <div className="product-option-block">
              <div className="option-heading">
                <span>FINISH / STYLE:</span>
                <span>{selectedFinish}</span>
              </div>

              <div className="finish-options">
                {["Natural", "Warm Beige", "Earthy Brown"].map(
                  (finish) => (
                    <button
                      type="button"
                      key={finish}
                      className={`finish-option ${
                        selectedFinish === finish ? "active" : ""
                      }`}
                      onClick={() => setSelectedFinish(finish)}
                    >
                      {finish}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="product-buy-row">
              <div className="quantity-control">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity(Math.max(1, quantity - 1))
                  }
                >
                  −
                </button>

                <span>{quantity}</span>

                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </div>

              <button
                className="add-to-cart-button"
                type="button"
                onClick={addToCart}
              >
                ♧ {addedToCart ? "Added to Cart" : "Add to Cart"}
              </button>

              <button className="product-heart-button" type="button">
                ♡
              </button>
            </div>

            {addedToCart && (
              <p className="cart-feedback">
                Added {quantity} {currentProduct.name} to your cart.
              </p>
            )}

            <button
              className="buy-now-button"
              type="button"
              onClick={addToCart}
            >
              ♢ Buy Now with One-Click
            </button>

            <div className="product-promises">
              <p>♧ Ships with carefully prepared packaging</p>
              <p>♧ Free 30-day returns</p>
              <p>♧ Supporting independent artisan makers</p>
            </div>
          </div>
        </section>

        <section className="craftsmanship-section">
          <p className="section-eyebrow">
            PROVENANCE & CRAFTSMANSHIP
          </p>

          <h2>Every piece tells a deliberate story</h2>

          <div className="product-accordions">
            <div className="accordion-item">
              <button
                type="button"
                className="accordion-heading"
                onClick={() => toggleAccordion("story")}
              >
                <span>♧ Description & Slow Living Story</span>
                <span>
                  {activeAccordion === "story" ? "⌃" : "⌄"}
                </span>
              </button>

              {activeAccordion === "story" && (
                <div className="accordion-content">
                  <p>
                    The {currentProduct.name} is a thoughtfully selected
                    handmade piece, created using {currentProduct.material}.
                    Each piece celebrates natural materials, careful
                    craftsmanship, and the beauty of slow living.
                  </p>
                </div>
              )}
            </div>

            <div className="accordion-item">
              <button
                type="button"
                className="accordion-heading"
                onClick={() => toggleAccordion("dimensions")}
              >
                <span>▤ Dimensions & Care Instructions</span>
                <span>
                  {activeAccordion === "dimensions" ? "⌃" : "⌄"}
                </span>
              </button>

              {activeAccordion === "dimensions" && (
                <div className="accordion-content">
                  <p>
                    Clean gently according to the material. Small variations
                    in handmade pieces are part of their character.
                  </p>
                </div>
              )}
            </div>

            <div className="accordion-item">
              <button
                type="button"
                className="accordion-heading"
                onClick={() => toggleAccordion("artisan")}
              >
                <span>
                  ♙ Meet the Artisan: {currentProduct.artisan}
                </span>
                <span>
                  {activeAccordion === "artisan" ? "⌃" : "⌄"}
                </span>
              </button>

              {activeAccordion === "artisan" && (
                <div className="accordion-content">
                  <p>
                    This piece is presented by {currentProduct.artisan},
                    based in {currentProduct.location}.
                  </p>
                </div>
              )}
            </div>

            <div className="accordion-item">
              <button
                type="button"
                className="accordion-heading"
                onClick={() => toggleAccordion("shipping")}
              >
                <span>▣ Shipping & Safe Delivery</span>
                <span>
                  {activeAccordion === "shipping" ? "⌃" : "⌄"}
                </span>
              </button>

              {activeAccordion === "shipping" && (
                <div className="accordion-content">
                  <p>
                    Orders are carefully prepared and packed to help protect
                    your purchase during delivery.
                  </p>
                </div>
              )}
            </div>
          </div>
        </section>

        <section className="reviews-section" id="reviews">
          <div className="reviews-title-row">
            <div>
              <p className="section-eyebrow">KIND WORDS</p>
              <h2>Verified Patron Reviews</h2>
            </div>
          </div>

          <div className="review-summary">
            <div className="review-score">
              <strong>4.9</strong>
              <span>★★★★★</span>
              <p>Based on 128 customer reviews</p>
            </div>

            <div className="review-bars">
              {[
                ["5 stars", "94%"],
                ["4 stars", "6%"],
                ["3 stars", "0%"],
                ["2 stars", "0%"],
                ["1 star", "0%"],
              ].map(([label, percent]) => (
                <div className="review-bar-row" key={label}>
                  <span>{label}</span>
                  <div className="review-bar-track">
                    <div style={{ width: percent }}></div>
                  </div>
                  <span>{percent}</span>
                </div>
              ))}
            </div>

            <div className="recommend-box">
              <span>♡</span>
              <strong>100%</strong>
              <p>would recommend this product</p>
            </div>
          </div>

          <div className="review-cards">
            {reviews.map((review) => (
              <article className="review-card" key={review.name}>
                <div className="review-card-top">
                  <span>★★★★★</span>
                  <time>{review.date}</time>
                </div>

                <h3>{review.title}</h3>
                <p>{review.text}</p>

                <div className="review-author">
                  <div>
                    <strong>{review.name}</strong>
                    <span>♡ Verified Patron</span>
                  </div>
                  <span>♧ {review.helpful}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="pairings-section">
          <div className="pairings-heading">
            <div>
              <p className="section-eyebrow">ATELIER PAIRINGS</p>
              <h2>Complete the Look & Cherish</h2>
            </div>
          </div>

          <div className="pairings-grid">
            {relatedProducts.map(([id, item]) => (
              <article className="pairing-card" key={id}>
                <div className="pairing-image-wrap">
                  <span>{item.category}</span>
                  <img src={item.images[0]} alt={item.name} />
                </div>

                <p>{item.material}</p>
                <h3>{item.name}</h3>
                <strong>${item.price.toFixed(2)}</strong>

                <Link
                  to={`/product-details?id=${id}&image=${encodeURIComponent(item.images[0])}&name=${encodeURIComponent(item.name)}&category=${encodeURIComponent(item.category)}&material=${encodeURIComponent(item.material)}&price=${item.price}`}
                >
                  View Product
                </Link>
              </article>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default ProductDetails;