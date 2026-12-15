

function Footer() {
  return (
    <footer className="site-footer" id="footer">

      <div className="footer-main">

        <div className="footer-intro">
          <a href="/" className="footer-brand">Craftique</a>

          <h3>Join our Slow Living Circle</h3>

          <p>
            Receive intimate seasonal dispatches, private studio
            previews and conversations with independent ceramicists
            and weavers.
          </p>

          <form className="subscribe-form" onSubmit={(event) => {
            event.preventDefault();
            alert("Thank you for joining Craftique!");
          }}>
            <input
              type="email"
              placeholder="Enter your email address"
              required
            />

            <button type="submit">Subscribe</button>
          </form>

          <small>
            ♡ Mindful, sustainable packaging & carbon-neutral transport
          </small>
        </div>

        <div className="footer-column">
          <strong>Atelier Shop</strong>
          <a href="#shop">Ceramics & Stoneware</a>
          <a href="#shop">Raw Linen Textiles</a>
          <a href="#shop">Botanical Wax Candles</a>
          <a href="#shop">Turned Woodwork</a>
          <a href="#shop">Limited Studio Batches</a>
        </div>

        <div className="footer-column">
          <strong>Our World</strong>
          <a href="#about">Our Story</a>
          <a href="#artisans">The Artisans</a>
          <a href="#about">Ethical Sourcing</a>
          <a href="#about">Sustainability Charter</a>
          <a href="#artisans">Studio Visits</a>
        </div>

        <div className="footer-column">
          <strong>Care & Concierge</strong>
          <a href="#footer">Customer Concierge</a>
          <a href="#footer">Artisan Care Guides</a>
          <a href="#footer">Shipping & Deliveries</a>
          <a href="#footer">Slow Returns Policy</a>
          <a href="#footer">Bespoke Commissions</a>
        </div>

      </div>

      <div className="footer-bottom">
        <span>♡ 1% For The Planet Member</span>
        <span>♧ B Corp Certified Studio Network</span>
        <span>▣　◎　◉</span>
        <span>© 2024 Craftique Handmade Goods.</span>
      </div>

    </footer>
  );
}

export default Footer;
