// Gallery.jsx
import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../comps/Card";
import { ShoppingBag } from "lucide-react";

export default function Gallery() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-blue-50 to-white dark:from-gray-900 dark:to-gray-950 w-full">
        <ShoppingBag className="animate-bounce text-blue-500 dark:text-blue-400 w-10 h-10 mb-4" />
        <p className="text-xl text-gray-700 dark:text-gray-300 animate-pulse">
          Loading products...
        </p>
      </div>
    );
  }

  return (
    <section id="gallery" className="bg-gradient-to-b from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-950 dark:to-gray-900 py-20 px-6 min-h-screen w-full">
      <div className="text-center mb-14">
        <h1 className="text-4xl font-extrabold text-gray-800 dark:text-white tracking-tight mb-3">
          Our Products
        </h1>
     
      </div>

      <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto">
        {products.map((product) => (
          <Card key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
