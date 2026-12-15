

         const reviews = [
  {
    quote: "The unboxing felt like a quiet meditation.",
    text: "The amphora vase arrived wrapped in pressed wildflower paper with a signed handwritten note from Sofia. The weight and raw tactile feel of the clay completely transform our entryway table.",
    initials: "EK",
    name: "Elena K.",
    role: "Architect • San Francisco, CA"
  },
  {
    quote: "True heirloom quality linen.",
    text: "The dusty rose throw blanket is softer than any industrial textile I've owned. It has survived three gentle washes and only grown richer in character.",
    initials: "MT",
    name: "Marcus Thorne",
    role: "Interior Stylist • Brooklyn, NY"
  },
  {
    quote: "Sensory grounding after a long day.",
    text: "The Smoked Oak candle doesn't smell artificial at all. It fills our living room with gentle cedarwood and green fig.",
    initials: "CL",
    name: "Claire Laurent",
    role: "Botanist • Vancouver, BC"
  }
];

function Testimonials() {
  return (
    <section className="testimonials-section">

      <div className="testimonials-heading">
        <p className="eyebrow">Living with Intention</p>
        <h2>Beloved by Mindful Collectors</h2>
        <p>
          Read reflections from those who have made room in their homes
          for our makers’ quiet craft.
        </p>
      </div>

      <div className="testimonial-grid">
        {reviews.map((review) => (
          <article className="testimonial-card" key={review.name}>

            <div className="stars">☆ ☆ ☆ ☆ ☆</div>

            <h3>“{review.quote}”</h3>

            <p>{review.text}</p>

            <div className="reviewer">
              <span>{review.initials}</span>

              <div>
                <strong>{review.name}</strong>
                <small>{review.role}</small>
              </div>
            </div>

          </article>
        ))}
      </div>

    </section>
  );
}

export default Testimonials;