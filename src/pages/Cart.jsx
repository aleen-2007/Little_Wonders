import { useState } from "react";
import { Link } from "react-router-dom";
import "../css/pages.css";
import candle from "../images/candle.jpg";
import crochet from "../images/crochet.jpg"; 
import candleholder from "../images/candleholder.jpg";
import flowers from "../images/flowers.jpg";
import mug from "../images/mug.jpg";
import vase from "../images/vase.jpg";
const initialProducts = [
  {
    id: 1,
    name: "Handmade Ceramic Vase",
    maker: "Crafted by Sofia",
    detail: "Natural Terracotta • Medium",
    price: 78,
    quantity: 1,
    color: "#c58e70",
    tag: "HANDMADE",
    image: vase
  },
  {
    id: 2,
    name: "Crochet Flower Bouquet",
    maker: "Crafted by Emma",
    detail: "Soft Cotton • Handmade",
    price: 46,
    quantity: 2,
    color: "#dfb8a8",
    tag: "BESTSELLER",
    image: crochet
  }
];

function Cart() {
  const [products, setProducts] = useState(initialProducts);
  const [promo, setPromo] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");

  const count = products.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = products.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal >= 80 || subtotal === 0 ? 0 : 8;
  const tax = subtotal * 0.065;
  const total = subtotal + shipping + tax - discount;

  const money = (value) => "$" + value.toFixed(2);

  function changeQuantity(id, amount) {
    setProducts(products.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(1, item.quantity + amount) }
        : item
    ));
  }

  function removeProduct(id) {
    setProducts(products.filter(item => item.id !== id));
  }

  function applyPromo() {
    if (promo.trim().toUpperCase() === "SLOW10") {
      setDiscount(subtotal * 0.10);
      setMessage("Promo code applied successfully!");
    } else {
      setDiscount(0);
      setMessage("Invalid promo code.");
    }
  }

  return (
    <div className="cq">

      <div className="top-message">
        Free artisan gift packaging on orders over $80
      </div>

      <nav className="navbar">
        <h2>Craftique</h2>
        <div>
          <Link to="/login">Home</Link>
          <Link to="/cart">Shop</Link>
          <Link to="/cart">Cart ({count})</Link>
          <Link to="/login">Account</Link>
        </div>
      </nav>

      <main className="cart-page">

        <div className="cart-title">
          <div>
            <p className="eyebrow">YOUR COLLECTION</p>
            <h1>Shopping Cart</h1>
            <p>Thoughtfully made pieces, chosen just for you.</p>
          </div>
          <Link to="/login" className="back-link">← Continue Shopping</Link>
        </div>

        <div className="gift-bar">
          <div className="gift-icon">🎁</div>
          <div className="gift-text">
            <strong>A little something extra</strong>
            <p>Enjoy complimentary shipping on orders over $80.</p>
          </div>
          <span className="badge">FREE SHIPPING</span>
          <div className="progress">
            <div className="bar">
              <div
                className="bar-fill"
                style={{ width: `${Math.min((subtotal / 80) * 100, 100)}%` }}
              ></div>
            </div>
            <div className="progress-labels">
              <span>{subtotal >= 80 ? "You've unlocked free shipping!" : `${money(80 - subtotal)} away from free shipping`}</span>
              <span>$80</span>
            </div>
          </div>
        </div>

        <div className="cart-layout">

          <div>
            <div className="cart-head">
              <span>PRODUCT</span>
              <span>PRICE</span>
              <span>QUANTITY</span>
              <span>TOTAL</span>
            </div>

            {products.length === 0 ? (
              <div className="empty">
                <h2>Your cart is empty</h2>
                <p>Discover something beautiful and handmade.</p>
                <Link to="/login">Continue Shopping</Link>
              </div>
            ) : (
              products.map(item => (
                <div className="cart-item" key={item.id}>

                  <div className="item-main">
                    <div
  className="thumb"
  style={{
    backgroundImage: `url(${item.image})`,
    backgroundSize: "cover",
    backgroundPosition: "center"
  }}
>
  <span className="thumb-tag">{item.tag}</span>
</div>

                    <div className="item-details">
                      <p className="eyebrow">{item.maker}</p>
                      <h3>{item.name}</h3>
                      <p>{item.detail}</p>
                      <button
                        className="remove-btn"
                        onClick={() => removeProduct(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="unit">{money(item.price)}</div>

                  <div className="qty">
                    <button onClick={() => changeQuantity(item.id, -1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => changeQuantity(item.id, 1)}>+</button>
                  </div>

                  <div className="line-total">
                    {money(item.price * item.quantity)}
                  </div>

                </div>
              ))
            )}

            <div className="gift-note">
              <div className="gift-note-head">
                <span className="gn-icon">✉</span>
                <div>
                  <h3>A Personal Touch</h3>
                  <p>Add a gift message to your order.</p>
                </div>
              </div>

              <div className="gift-form">
                <label>Recipient Name</label>
                <input type="text" placeholder="Enter recipient name" />

                <label>Gift Message</label>
                <textarea placeholder="Write your personal message..." rows="3"></textarea>
              </div>

              <div className="gift-foot">
                Beautifully wrapped with love.
              </div>
            </div>
          </div>

          <aside>
            <div className="card summary">

              <h3>Order Summary</h3>
              <p className="muted">Handcrafted pieces, delivered with care.</p>

              <dl>
                <div>
                  <dt>Subtotal ({count} items)</dt>
                  <dd>{money(subtotal)}</dd>
                </div>

                <div>
                  <dt>Estimated Shipping</dt>
                  <dd>{shipping === 0 ? "Free" : money(shipping)}</dd>
                </div>

                <div>
                  <dt>Estimated Sales Tax</dt>
                  <dd>{money(tax)}</dd>
                </div>
              </dl>

              <span className="mini-label">STUDIO GUILD / PROMO CODE</span>

              <div className="promo">
                <input
                  type="text"
                  placeholder="E.G. SLOW10"
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                />
                <button type="button" onClick={applyPromo}>Apply</button>
              </div>

              {message && <p className="promo-message">{message}</p>}

              <div className="total">
                <div>
                  <strong>Total</strong>
                  <small>Including estimated taxes</small>
                </div>
                <span>{money(total)}</span>
              </div>

              <Link to="/checkout" className="primary checkout">
                🔒 Proceed to Checkout
              </Link>

              <p className="pay-note">Secure checkout • Safe payments</p>

              <ul className="guarantees">
                <li>✓ Secure payment protection</li>
                <li>✓ Carefully packaged by artisans</li>
                <li>✓ Handmade authenticity guaranteed</li>
              </ul>

            </div>
          </aside>

        </div>

        <div className="quote">
          <p>"Every handmade piece carries a story."</p>
          <span>— The Craftique Team</span>
        </div>

        <section className="suggest">
          <div className="suggest-head">
            <div>
              <p className="eyebrow">YOU MAY ALSO LOVE</p>
              <h2>Complete Your Collection</h2>
            </div>
          </div>

          <div className="suggest-grid">
  <div className="s-card">
    <div className="s-img" style={{ backgroundImage: `url(${mug})`, backgroundSize: "cover", backgroundPosition: "center" }}></div>
    <h3>Handmade Pottery</h3>
    <p>$58.00</p>
  </div>

  <div className="s-card">
    <div className="s-img" style={{ backgroundImage: `url(${flowers})`, backgroundSize: "cover", backgroundPosition: "center" }}></div>
    <h3>Soft Crochet Flowers</h3>
    <p>$35.00</p>
  </div>

  <div className="s-card">
    <div className="s-img" style={{ backgroundImage: `url(${candle})`, backgroundSize: "cover", backgroundPosition: "center" }}></div>
    <h3>Natural Candle</h3>
    <p>$28.00</p>
  </div>
<div className="s-card">
  <div
    className="s-img"
    style={{
      backgroundImage: `url(${candleholder})`,
      backgroundSize: "cover",
      backgroundPosition: "center"
    }}
  ></div>
  <h3>Crochet Candle Holder</h3>
  <p>$32.00</p>
</div>

</div>
            
        </section>

      </main>

      <footer className="main-footer">
  <div className="footer-top">
    <div className="footer-newsletter">
      <h2>Craftique</h2>
      <h3>Join our Slow Living Circle</h3>
      <p>Get early access, previews, and conversations with independent ceramicists and weavers.</p>

      <form className="footer-form">
        <input type="email" placeholder="Enter your email address" />
        <button type="submit">Subscribe</button>
      </form>

      <p className="footer-note">© Mindful, sustainable packaging & carbon-neutral transport</p>
    </div>

    <div className="footer-links">
      <div>
        <h4>ATELIER SHOP</h4>
        <p>Ceramics & Stoneware</p>
        <p>Raw Linen Textiles</p>
        <p>Botanical Wax Candles</p>
        <p>Turned Woodwork</p>
        <p>Limited Studio Batches</p>
      </div>

      <div>
        <h4>OUR WORLD</h4>
        <p>Our Story</p>
        <p>The Artisans</p>
        <p>Ethical Sourcing</p>
        <p>Sustainability Charter</p>
        <p>Studio Visits</p>
      </div>

      <div>
        <h4>CUSTOMER CARE</h4>
        <p>Shopping Cart</p>
        <p>Checkout & Delivery</p>
        <p>Account Sign In</p>
        <p>Shipping & Deliveries</p>
        <p>Slow Returns Policy</p>
      </div>
    </div>
  </div>

  <div className="footer-bottom">
    <p>© 2026 Craftique Handmade Goods.</p>
    <p>© 1% For The Planet Member • B Corp Certified Studio Network</p>
  </div>
</footer>

    </div>
  );
}

export default Cart;