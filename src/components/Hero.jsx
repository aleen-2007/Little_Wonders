
function Hero() {
  return (
    <section className="hero-section">

      <div className="hero-copy">

        <p className="eyebrow">
          ✦ Spring Provenance Dispatch Vol. IX
        </p>

        <h1>
          Crafted with <em>Intention</em>,
          Cherished for Generations.
        </h1>

        <p className="hero-description">
          Discover unique handmade ceramics, woven organic
          textiles, and botanical goods created by independent
          master artisans around the globe.
        </p>

        <div className="hero-buttons">
          <a href="#collections" className="button button-dark">
            Explore New Collection →
          </a>

          <a href="#artisans" className="button button-light">
            Meet Our Artisans
          </a>
        </div>

        <div className="artisan-note">
          <span>SR　AB　SS</span>
          <strong>64 Master Artisans</strong>
          connected directly to intentional homes.
        </div>

      </div>

      <div className="hero-visual">
        <img
          src="https://d2r9epyceweg5n.cloudfront.net/stores/002/177/269/rte/THL_9846.jpg"
          alt="Handmade ceramic pottery"
        />

        <span className="limited-tag">
          ✿ Batch 08 / Limited Run
        </span>

        <div className="masterpiece-card">
          <small>✿ FEATURED MASTERPIECE</small>
          <strong>Handmade by Sofia Ramos</strong>
          <p>
            Every vessel holds the memory of Oaxaca's red clay
            and eighty hours of wood-fire patience.
          </p>
        </div>

      </div>

    </section>
  );
}

export default Hero;