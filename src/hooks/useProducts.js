
import { useState, useEffect } from "react";

const API_URL =
  "https://6b2053c28adfc6ddf4fb5365.mockapi.io/products";

const fallbackImages = {
  Crochet:
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",

  Ceramics:
    "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900",

  Textiles:
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",

  default:
    "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=900",
};

const productImages = {
  "Handmade Crochet Bag":
    "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=900",

  "Handmade Ceramic Plate":
    "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900",

  "Crochet Cushion":
    "https://www.bloomycocoon.com/assets/crochet_cushion_cover-BtWQq08C-BtWQq08C.png",

  "Handmade Pottery Vase":
    "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=900",

  "Woven Wall Hanging":
    "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=900",

  "Handmade Crochet Basket":
    "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=900",
};

function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load products");
        }

        const data = await response.json();

        const formattedProducts = data.map((product) => ({
          ...product,
          id: String(product.id),
          price: Number(product.price),
          maker: product.maker || "Craftique Artisan",
          rating: Number(product.rating) || 4.8,
          reviews: Number(product.reviews) || 0,
          availability: product.availability || "In Stock Only",
          values: product.values || [],
          image:
            productImages[product.name] ||
            product.image ||
            fallbackImages[product.category] ||
            fallbackImages.default,
        }));

        setProducts(formattedProducts);
      } catch (err) {
        setError(
          "Something went wrong while loading products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    }

    getProducts();
  }, []);

  return { products, loading, error };
}

export default useProducts;