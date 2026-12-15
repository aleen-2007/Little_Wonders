

const galleryImages = [
  {
    image: "https://lefoufou-creation.fr/images/posts/vente-artisanat.webp",
    alt: "Handmade pottery studio"
  },
  {
    image: "https://maisonsana.com/cdn/shop/articles/IMG_3686.jpg?v=1734008773",
    alt: "Handmade home decorations"
  },
  {
    image: "https://d2r9epyceweg5n.cloudfront.net/stores/002/177/269/rte/THL_9846.jpg",
    alt: "Artisan craft shop"
  },
  {
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",
    alt: "Handmade artisan products"
  }
];

function Gallery() {
  return (
    <section className="section living-section" id="journal">
      <div className="section-heading heading-with-link">
        <div>
          <p className="eyebrow">#CraftiqueAtHome</p>
          <h2>Living with Craftique</h2>
          <p>
            Glimpses into spaces shaped by intentional materials,
            collected across our community.
          </p>
        </div>

        <a href="#footer" className="text-link">
          Share Your Sanctuary
        </a>
      </div>

      <div className="living-grid">
        {galleryImages.map((item, index) => (
          <img
            key={index}
            src={item.image}
            alt={item.alt}
          />
        ))}
      </div>
    </section>
  );
}

export default Gallery;