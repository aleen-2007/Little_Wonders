
const categories = [
  {
    name: "Artisan Ceramics",
    description: "Handmade pottery and ceramic pieces",
    image: "https://lefoufou-creation.fr/images/posts/vente-artisanat.webp"
  },
  {
    name: "Woven Textiles",
    description: "Soft handmade fabrics and woven art",
    image: "https://artspoke.art/crafts-textiles.png"
  },
  {
    name: "Botanical Candles",
    description: "Hand-poured natural candles",
    image: "https://i.etsystatic.com/65005776/r/il/98ea2d/8027044163/il_fullxfull.8027044163_ii7t.jpg"
  },
  {
    name: "Wooden Crafts",
    description: "Natural wood and handmade details",
    image: "https://maisonsana.com/cdn/shop/articles/IMG_3686.jpg?v=1734008773"
  },
  {
    name: "Handmade Jewelry",
    description: "Unique jewelry and artisan accessories",
    image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900"
  }
];

function Categories() {
  return (
    <section className="section categories-section" id="collections">

      <div className="section-heading heading-with-link">
        <div>
          <p className="eyebrow">Curated Collections</p>
          <h2>Shop by Craft</h2>
          <p>
            Thoughtfully designed objects for everyday rituals and slow living.
          </p>
        </div>

        <a href="#shop" className="text-link">
          View All Disciplines →
        </a>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <a href="#shop" className="category-card" key={category.name}>

            <div className="category-image">
              <img src={category.image} alt={category.name} />
              <span>{category.count}</span>
            </div>

            <h3>{category.name}</h3>
            <p>{category.description}</p>

          </a>
        ))}
      </div>

    </section>
  );
}

export default Categories;