import { useEffect, useState } from "react";
import axios from "../api/axios";
import { toast } from "react-toastify";
import ProductCard from "../components/ProductCard";

export default function Products() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("/products");
        setProducts(res.data);
      } catch (err) {
        toast.error("Failed to load products");
        console.error(err);
      }
    };
    fetchProducts();
  }, []);

  return (
    <div
      className="
        min-h-screen p-4 sm:p-6
        bg-linear-to-br from-blue-100 via-purple-100 to-pink-100
        dark:from-gray-950 dark:via-gray-900 dark:to-gray-950
        transition-colors duration-500
      "
    >
      <h1
        className="
          text-xl sm:text-2xl font-bold mb-5
          text-gray-900 dark:text-gray-100
          border-b border-gray-300 dark:border-gray-700 pb-2
        "
      >
        Products
      </h1>

      {products.length > 0 ? (
        <div
          className="
            grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
            gap-4 sm:gap-6
          "
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="text-gray-700 dark:text-gray-300 text-center mt-10">
          No products available.
        </p>
      )}
    </div>
  );
}
