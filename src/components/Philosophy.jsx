
function Philosophy() {
  return (
    <section className="philosophy-section" id="artisans">

      <div className="philosophy-image">
        <img
          src="https://d2r9epyceweg5n.cloudfront.net/stores/002/177/269/rte/THL_9846.jpg"
          alt="Artisan making pottery"
        />

        <div className="studio-label">
          <strong>⌖ Oaxaca Valley, Mexico</strong>
          <span>Studio of Master Ramos</span>
          <small>Generational red clay firing since 1974</small>
        </div>
      </div>

      <div className="philosophy-copy" id="about">

        <p className="eyebrow">
          ♧ Slow Craft Philosophy
        </p>

        <h2>The Heart Behind Every Curve</h2>

        <p className="philosophy-description">
          We believe objects should carry a soul. Every bowl,
          weave, and candle in Craftique is born from patient
          hands and decades of generational mastery — never
          rushed on automated assembly lines.
        </p>

        <blockquote>
          “When you bring an object shaped by another human's
          touch into your home, you welcome their patience,
          their quietude, and their lineage into your mornings.”

          <footer>
            <strong>Sofia Ramos</strong>
            <span>Master Ceramicist</span>
          </footer>
        </blockquote>

        <div className="stats">
          <div>
            <strong>100%</strong>
            <span>Plastic-Free Atelier Packaging</span>
          </div>

          <div>
            <strong>64</strong>
            <span>Independent Family Studios</span>
          </div>

          <div>
            <strong>2.4X</strong>
            <span>Fair-Trade Base Wage Paid</span>
          </div>
        </div>

        <a href="#journal" className="button button-dark">
          Read The Journal Dispatch ↗
        </a>

      </div>
    </section>
  );
}

export default Philosophy;
