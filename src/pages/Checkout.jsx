 import { useState } from "react";
 import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, auth } from "../firebase";
import { Link } from "react-router-dom";
import "../css/pages.css";

import vase from "../images/vase.jpg";
import decor from "../images/decor.jpg";
import candle from "../images/candle.jpg";

function Checkout() {
  const [shipping, setShipping] = useState("standard");
  const [payment, setPayment] = useState("card");
  const [billingSame, setBillingSame] = useState(true);
  const [orderMessage, setOrderMessage] = useState("");

  const subtotal = 224;
  const tax = 14.56;
  const shippingCost = shipping === "express" ? 15 : 0;
  const total = subtotal + tax + shippingCost;
  async function handlePlaceOrder() {
  try {
    const user = auth.currentUser;

    if (!user) {
      setOrderMessage("Please log in before placing your order.");
      return;
    }

    await addDoc(
      collection(db, "users", user.uid, "orders"),
      {
        userId: user.uid,
        email: user.email,
        items: [
          {
            name: "Earthy Fluted Stoneware Vase",
            price: 78
          },
          {
            name: "Hand-Woven Flax Linen Throw",
            price: 110
          },
          {
            name: "Cedar & Wild Lavender Candle",
            price: 36
          }
        ],
        subtotal: subtotal,
        tax: tax,
        shippingCost: shippingCost,
        total: total,
        shippingMethod: shipping,
        paymentMethod: payment,
        createdAt: serverTimestamp()
      }
    );

    setOrderMessage("Your order has been placed successfully!");
  } catch (error) {
    console.error(error);
    setOrderMessage("Could not save your order. Please try again.");
  }
}

  return (
    <div className="checkout-page">
      <div className="checkout-top-message">
        Complimentary Carbon-Neutral Shipping on All Orders
      </div>

      <nav className="checkout-navbar">
        <div className="checkout-nav-links">
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/cart">Cart</Link>
        </div>

        <Link to="/" className="checkout-logo">Craftique</Link>

        <Link to="/login">Account</Link>
      </nav>

      <main className="checkout-container">

        <div className="checkout-heading">
          <span>THE FINAL DETAILS</span>
          <h1>Complete Your Order</h1>
          <p>
            A thoughtful journey from our artisan studios to your home.
          </p>
        </div>

        <div className="checkout-layout">

          <section className="checkout-form">

            <div className="checkout-section">
              <span className="section-number">01</span>
              <div>
                <h2>Contact & Provenance</h2>
                <p>Your details for studio dispatches and tracking.</p>
              </div>
            </div>

            <label>Email Address for Studio Dispatches & Tracking</label>
            <input type="email" placeholder="Your email address" />

            <Link to="/login" className="checkout-login-link">
              Log in for loyalty points
            </Link>

            <label className="checkout-checkbox">
              <input type="checkbox" />
              <span>
                Receive seasonal stories, artist interviews, and early access
                studio drops.
              </span>
            </label>

            <label>Mobile Phone</label>
            <p className="field-note">
              For carrier updates and fragile parcel dispatch.
            </p>
            <input type="tel" placeholder="+1 (555) 438-9210" />

            <div className="checkout-section">
              <span className="section-number">02</span>
              <div>
                <h2>Destination Atelier</h2>
                <p>Where should your handmade pieces arrive?</p>
              </div>
            </div>

            <div className="checkout-two">
              <div>
                <label>First Name</label>
                <input type="text" placeholder="Clara" />
              </div>

              <div>
                <label>Last Name</label>
                <input type="text" placeholder="Vance" />
              </div>
            </div>

            <label>Street Address</label>
            <input
              type="text"
              placeholder="742 Evergreen Terrace, Studio 4B"
            />

            <label>Apartment, Suite, Unit (Optional)</label>
            <input type="text" placeholder="Additional address details" />

            <label>Gate Entry Instructions (Optional)</label>
            <input type="text" placeholder="Entry code or delivery notes" />

            <div className="checkout-two">
              <div>
                <label>City</label>
                <input type="text" placeholder="Portland" />
              </div>

              <div>
                <label>State / Province</label>
                <input type="text" placeholder="OR" />
              </div>
            </div>

            <div className="checkout-two">
              <div>
                <label>Postal Code</label>
                <input type="text" placeholder="97201" />
              </div>

              <div>
                <label>Country / Region</label>
                <select defaultValue="">
                  <option value="" disabled>Select country</option>
                  <option>United States</option>
                  <option>Palestine</option>
                  <option>United Kingdom</option>
                  <option>Jordan</option>
                </select>
              </div>
            </div>

            <label className="checkout-checkbox">
              <input type="checkbox" />
              <span>Save this address to my Slow Living Vault</span>
            </label>

            <div className="checkout-section">
              <span className="section-number">03</span>
              <div>
                <h2>Mindful Transit Method</h2>
                <p>
                  Reinforced packaging, careful handling and wood cushioning.
                </p>
              </div>
            </div>

            <label className={`shipping-choice ${shipping === "standard" ? "selected" : ""}`}>
              <input
                type="radio"
                name="shipping"
                checked={shipping === "standard"}
                onChange={() => setShipping("standard")}
              />
              <span className="shipping-choice-content">
                <strong>Standard Climate-Neutral Courier</strong>
                <small>
                  Carbon-offset delivery. Arrives within 3–5 business days.
                  Handled with soft cushioning.
                </small>
              </span>
              <strong>Free</strong>
            </label>

            <label className={`shipping-choice ${shipping === "express" ? "selected" : ""}`}>
              <input
                type="radio"
                name="shipping"
                checked={shipping === "express"}
                onChange={() => setShipping("express")}
              />
              <span className="shipping-choice-content">
                <strong>Express Studio Courier</strong>
                <small>
                  Heavy ceramic crate and priority handling. Arrives within
                  1–2 business days with dedicated fragile wood framing.
                </small>
              </span>
              <strong>$15.00</strong>
            </label>

            <div className="botanical-option">
              <span>✦</span>
              <div>
                <strong>Complimentary Botanical Inscription</strong>
                <p>
                  Recycled twine wrap, dried wildflower sprig and
                  hand-calligraphed seeded paper.
                </p>
              </div>
            </div>

            <div className="checkout-section">
              <span className="section-number">04</span>
              <div>
                <h2>Payment Architecture</h2>
                <p>Secure and encrypted studio order system.</p>
              </div>
            </div>

            <div className="secure-payment">
              <span>🔒 Encrypted</span>
              <span>VISA • MC • AMEX</span>
            </div>

            <label className={`payment-choice ${payment === "card" ? "selected" : ""}`}>
              <input
                type="radio"
                name="payment"
                checked={payment === "card"}
                onChange={() => setPayment("card")}
              />
              <strong>Credit / Debit Card</strong>
            </label>

            {payment === "card" && (
              <div className="card-details">
                <label>Card Number</label>
                <input type="text" placeholder="4537 8920 4819 4281" />

                <div className="checkout-two">
                  <div>
                    <label>Expiry Date</label>
                    <input type="text" placeholder="MM / YY" />
                  </div>

                  <div>
                    <label>Security Code (CVV)</label>
                    <input type="password" placeholder="CVV" />
                  </div>
                </div>

                <label>Name on Card</label>
                <input type="text" placeholder="CLARA VANCE" />

                <p className="encryption-note">
                  🔒 256-Bit Encrypted Studio Order System
                </p>
              </div>
            )}

            <label className={`payment-choice ${payment === "klarna" ? "selected" : ""}`}>
              <input
                type="radio"
                name="payment"
                checked={payment === "klarna"}
                onChange={() => setPayment("klarna")}
              />
              <span>
                <strong>Klarna • 4 Interest-Free Installments</strong>
                <small>0% APR • Pay $59.64 every two weeks without added fees.</small>
              </span>
            </label>

            <label className={`payment-choice ${payment === "paypal" ? "selected" : ""}`}>
              <input
                type="radio"
                name="payment"
                checked={payment === "paypal"}
                onChange={() => setPayment("paypal")}
              />
              <strong>PayPal Wallet / Pay Later</strong>
            </label>

            <label className="checkout-checkbox billing-checkbox">
              <input
                type="checkbox"
                checked={billingSame}
                onChange={(e) => setBillingSame(e.target.checked)}
              />
              <span>
                Billing address is identical to delivery destination.
              </span>
            </label>

            {!billingSame && (
              <div className="billing-address">
                <h3>Billing Address</h3>
                <input type="text" placeholder="Billing street address" />
                <div className="checkout-two">
                  <input type="text" placeholder="City" />
                  <input type="text" placeholder="Postal Code" />
                </div>
              </div>
            )}

          </section>

          <aside className="checkout-summary">

            <div className="bag-heading">
              <div>
                <h2>Artisanal Bag</h2>
                <p>3 Bespoke items</p>
              </div>
              <span>03</span>
            </div>

            <div className="bag-product">
              <img src={vase} alt="Earthy Fluted Stoneware Vase" />
              <div>
                <span className="product-maker">CRAFTED BY SOFIA</span>
                <h3>Earthy Fluted Stoneware Vase</h3>
                <p>Sand & Iron Wash • 24cm Height</p>
                <strong>$78.00</strong>
              </div>
            </div>

            <div className="bag-product">
              <img src={decor} alt="Hand-Woven Flax Linen Throw" />
              <div>
                <span className="product-maker">NORMANDY ATELIER</span>
                <h3>Hand-Woven Flax Linen Throw</h3>
                <p>Oatmeal Mélange • 140 × 200 cm</p>
                <strong>$110.00</strong>
              </div>
            </div>

            <div className="bag-product">
              <img src={candle} alt="Cedar and Wild Lavender Candle" />
              <div>
                <span className="product-maker">SMALL BATCH NO. 12</span>
                <h3>Cedar & Wild Lavender Candle</h3>
                <p>Unbleached Soy Wax • Small Batch</p>
                <strong>$36.00</strong>
              </div>
            </div>

            <div className="promo-area">
              <input type="text" placeholder="Enter promo code" />
              <button type="button">Apply</button>
            </div>

            <div className="summary-line">
              <span>Crafted Subtotal</span>
              <strong>$224.00</strong>
            </div>

            <div className="summary-line">
              <span>Safe Studio Courier</span>
              <strong>{shippingCost === 0 ? "Free" : "$15.00"}</strong>
            </div>

            <div className="summary-line">
              <span>Estimated Sustainable Taxes (State & Local)</span>
              <strong>$14.56</strong>
            </div>

            <div className="summary-total">
              <div>
                <span>Total Due</span>
                <p>Includes carbon-neutral freight</p>
              </div>
              <strong>${total.toFixed(2)}</strong>
            </div>

            <p className="currency-note">USD Currency</p>

           <button
  className="place-order"
  type="button"
  onClick={handlePlaceOrder}
>
  Confirm & Place Order (${total.toFixed(2)})
</button>

{orderMessage && (
  <p style={{ color: "green", marginTop: "15px", textAlign: "center" }}>
    {orderMessage}
  </p>
)}

            <p className="reservation-note">
              By completing your reservation, you endorse direct-to-artisan
              commerce.
            </p>

            <div className="artisan-guarantee">
              <p>✦ Direct Fair-Trade Maker Guarantee</p>
              <span>Artisans receive 70%+ of every order.</span>

              <p>✦ 30-Day Safe Transit Promise</p>
              <span>
                Ceramics are carefully tracked, protected and insured.
              </span>

              <p>✦ Thoughtful Packaging</p>
              <span>
                Every parcel is wrapped with sustainable materials.
              </span>
            </div>

            <div className="potter-quote">
              “Each glaze variation is an authentic imprint of the kiln firing.”
              <span>— Master Potter Hiroshi M., Studio Kyoto</span>
            </div>

          </aside>

        </div>

      </main>

      <footer className="checkout-footer">

        <div className="checkout-footer-top">

          <div className="checkout-newsletter">
            <h2>Craftique</h2>
            <h3>Join our Slow Living Circle</h3>
            <p>
              Receive intimate seasonal dispatches, private studio previews,
              and conversations with independent ceramicists and weavers.
            </p>

            <form className="checkout-newsletter-form">
              <input type="email" placeholder="Enter your email address" />
              <button type="button">Subscribe</button>
            </form>

            <p className="footer-sustainability">
              ✦ Mindful, sustainable packaging & carbon-neutral transport
            </p>
            <p className="footer-sustainability">
              ✦ 1% For The Planet Member • B Corp Certified Studio Network
            </p>
          </div>

          <div className="checkout-footer-links">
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

        <div className="checkout-footer-bottom">
          <p>© 2026 Craftique Handmade Goods.</p>
          <div className="checkout-payment-icons">
            <span>VISA</span>
            <span>MC</span>
            <span>AMEX</span>
            <span>PayPal</span>
          </div>
          <p>Made with intention, cherished for generations.</p>
        </div>

      </footer>

    </div>
  );
}

export default Checkout;