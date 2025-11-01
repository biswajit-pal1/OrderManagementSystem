import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "../api/axios";
import { toast } from "react-toastify";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [user, setUser] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const userRes = await axios.get("/auth/me");
          setUser(userRes.data);
        }
        const productRes = await axios.get(`/products/${id}`);
        setProduct(productRes.data);
      } catch (err) {
        toast.error("Failed to load product details");
        console.log(err);
      }
    };
    fetchData();
  }, [id]);

  if (!product)
    return (
      <div className="flex items-center justify-center min-h-screen text-lg text-gray-600 dark:text-gray-300">
        Loading...
      </div>
    );

  const isOwner = user?.role === "SELLER" && user?.id === product.sellerId;

  const increaseQuantity = () => {
    if (quantity < product.stock) setQuantity((prev) => prev + 1);
  };
  const decreaseQuantity = () => {
    if (quantity > 1) setQuantity((prev) => prev - 1);
  };

  const handleOrderClick = async () => {
    setLoading(true);
    try {
      await axios.post("/orders", {
        items: [{ productId: product.id, quantity }],
      });
      toast.success("Order placed successfully!");
      setQuantity(1);
    } catch (err) {
      toast.error("Failed to place order");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = () =>
    navigate(`/product/edit/${product.id}`, { state: { product } });
  const handleDeleteClick = async () => {
    if (!window.confirm(`Delete "${product.name}"?`)) return;
    try {
      await axios.delete(`/products/seller/${product.id}`);
      toast.success("Product deleted successfully!");
      navigate("/");
    } catch (err) {
      toast.error("Failed to delete product");
      console.log(err);
    }
  };

  return (
    <div
      className="
        min-h-screen 
        bg-linear-to-br from-blue-100 via-purple-100 to-pink-100 
        dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 
        py-10 px-4
      "
    >
      <div
        className="
          max-w-6xl mx-auto 
          bg-white/70 dark:bg-gray-800/60 
          backdrop-blur-2xl 
          border border-white/30 dark:border-gray-700/50 
          rounded-3xl shadow-2xl 
          overflow-hidden 
          flex flex-col md:flex-row 
          transition-all duration-500
        "
      >
        <div className="md:w-1/2 flex items-center justify-center bg-linear-to-br from-blue-100 via-purple-50 to-pink-100 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 p-4">
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.name}
              className="rounded-2xl w-full max-h-[500px] object-cover shadow-lg hover:scale-[1.02] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-80 flex items-center justify-center text-gray-500 dark:text-gray-400 bg-gray-200 dark:bg-gray-700 rounded-2xl">
              No Image Available
            </div>
          )}
        </div>
        <div className="md:w-1/2 p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900 dark:text-gray-100 mb-3">
              {product.name}
            </h1>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-5">
              {product.description}
            </p>

            <div className="mb-6">
              <p className="text-2xl font-semibold text-gray-900 dark:text-gray-100 mb-1">
                ₹{product.price}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Stock: {product.stock}
              </p>
            </div>
          </div>

          {isOwner && (
            <div className="mt-4 flex gap-3">
              <button
                onClick={handleEditClick}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition"
              >
                Edit
              </button>
              <button
                onClick={handleDeleteClick}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2.5 rounded-xl shadow-sm hover:shadow-md transition"
              >
                Delete
              </button>
            </div>
          )}

          {user?.role === "BUYER" && (
            <div className="mt-6">
              <div className="flex items-center gap-4 mb-4">
                <button
                  onClick={decreaseQuantity}
                  className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 w-9 h-9 rounded-full flex items-center justify-center text-lg font-semibold transition"
                >
                  −
                </button>
                <span className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                  {quantity}
                </span>
                <button
                  onClick={increaseQuantity}
                  className="bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-gray-100 w-9 h-9 rounded-full flex items-center justify-center text-lg font-semibold transition"
                >
                  +
                </button>
              </div>

              <p className="text-sm font-semibold text-gray-800 dark:text-gray-300 mb-4">
                Total: ₹{(quantity * product.price).toFixed(2)}
              </p>

              <button
                onClick={handleOrderClick}
                disabled={loading || quantity > product.stock}
                className="
                  bg-linear-to-r from-green-500 to-emerald-600 
                  hover:from-green-600 hover:to-emerald-700
                  text-white font-semibold 
                  px-6 py-2.5 rounded-xl 
                  shadow-md hover:shadow-lg 
                  disabled:bg-gray-400 
                  transition
                "
              >
                {loading ? "Ordering..." : "Place Order"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
