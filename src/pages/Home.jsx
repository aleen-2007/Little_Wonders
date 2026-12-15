
import Header from "../components/Header.jsx";
import Hero from "../components/Hero.jsx";
import Benefits from "../components/Benefits.jsx";
import Categories from "../components/Categories.jsx";
import FeaturedProducts from "../components/FeaturedProducts.jsx";
import Philosophy from "../components/Philosophy.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Gallery from "../components/Gallery.jsx";
import Footer from "../components/Footer.jsx";

import "../home.css";

function Home() {
  return (
    <>
      <div className="announcement">
        Free artisan gift packaging on orders over $80
        • Handcrafted in small batches with sustainable materials
      </div>

      <Header />

      <main>
        <Hero />
        <Benefits />
        <Categories />
        <FeaturedProducts />
        <Philosophy />
        <Testimonials />
        <Gallery />
      </main>

      <Footer />
    </>
  );
}

export default Home;